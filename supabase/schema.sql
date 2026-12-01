begin;
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.admin_users where user_id = auth.uid()); $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at := now(); return new; end; $$;

do $$
declare t text;
begin
 foreach t in array array['pages','project_categories','projects','team_members','partners','impact_statistics','success_stories','gallery','news'] loop
  execute format('create table public.%I (
   id uuid primary key default gen_random_uuid(),
   slug text not null unique check (slug ~ ''^[a-z0-9]+(-+[a-z0-9]+)*$'' and length(slug) <= 160),
   title text not null check (length(title) between 1 and 180),
   summary text not null default '''' check (length(summary) <= 1000),
   body text not null default '''' check (length(body) <= 30000),
   media_path text,
   media_alt text not null default '''',
   category text,
   status text not null default ''active'' check (status in (''active'',''completed'',''upcoming'')),
   kind text not null default '''',
   value integer check (value >= 0),
   verified boolean not null default false,
   approved boolean not null default false,
   location text not null default '''',
   outcome text not null default '''',
   external_url text check (external_url is null or external_url ~ ''^https://''),
   published boolean not null default false,
   created_at timestamptz not null default now(),
   updated_at timestamptz not null default now()
  )',t);
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon, authenticated',t);
  execute format('grant select on public.%I to anon, authenticated',t);
  execute format('grant insert, update, delete on public.%I to authenticated',t);
  execute format('create policy published_read on public.%I for select to anon, authenticated using (published%s)',t,
   case when t='impact_statistics' then ' and verified and value is not null' when t in ('partners','success_stories') then ' and approved' else '' end);
  execute format('create policy admin_write on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))',t);
  execute format('create index on public.%I (created_at desc) where published',t);
  execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()',t);
 end loop;
end $$;

alter table public.projects alter column category type uuid using category::uuid;
alter table public.projects add foreign key (category) references public.project_categories(id) on delete set null;
alter table public.projects add constraint project_reserved_slug check (slug not in ('upcoming','partners'));
create index on public.projects (category, status) where published;
alter table public.impact_statistics add check (not published or (verified and value is not null));
alter table public.success_stories add check (not published or (approved and length(body) > 0 and length(outcome) > 0));
alter table public.partners add check (not published or approved);
alter table public.gallery add check (kind in ('image','video') and (not published or media_path is not null or (kind='video' and external_url is not null)));
alter table public.team_members add check (kind in ('leadership','team','members'));

insert into public.project_categories (slug,title,published) values
 ('women-empowerment','Women Empowerment',true),
 ('skill-development','Skill Development',true),
 ('entrepreneurship','Entrepreneurship Development',true),
 ('education','Education & School Development',true),
 ('livelihood','Livelihood Support',true),
 ('community-development','Community Development',true);

create schema if not exists private;
create function private.limit_enquiry() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare recent integer;
begin
 new.email := lower(trim(new.email));
 perform pg_advisory_xact_lock(hashtextextended(tg_table_name || ':' || new.email,0));
 execute format('select count(*) from public.%I where email=$1 and created_at > now() - interval ''15 minutes''',tg_table_name)
 into recent using new.email;
 if recent >= 3 then raise exception 'Submission limit reached'; end if;
 return new;
end $$;
revoke all on function private.limit_enquiry() from public;

do $$
declare t text;
begin
 foreach t in array array['enquiries','volunteer_applications','csr_enquiries'] loop
  execute format('create table public.%I (
   id uuid primary key default gen_random_uuid(),
   name text not null check (length(trim(name)) between 2 and 120),
   email text not null check (length(email) <= 254 and email ~ ''^[^ @]+@[^ @]+[.][^ @]+$''),
   phone text not null default '''' check (length(phone) <= 40),
   organization text not null default '''' check (length(organization) <= 200),
   message text not null check (length(trim(message)) between 10 and 4000),
   consent boolean not null check (consent),
   status text not null default ''new'' check (status in (''new'',''in_progress'',''closed'')),
   created_at timestamptz not null default now(),
   updated_at timestamptz not null default now()
  )',t);
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon, authenticated',t);
  execute format('grant insert (name,email,phone,organization,message,consent) on public.%I to anon, authenticated',t);
  execute format('grant select, update(status) on public.%I to authenticated',t);
  execute format('create policy submit on public.%I for insert to anon, authenticated with check (status = ''new'' and consent)',t);
  execute format('create policy admin_read on public.%I for select to authenticated using ((select public.is_admin()))',t);
  execute format('create policy admin_status on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))',t);
  execute format('create index on public.%I (email,created_at desc)',t);
  execute format('create index on public.%I (status,created_at desc)',t);
  execute format('create trigger limit_submission before insert on public.%I for each row execute function private.limit_enquiry()',t);
  execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()',t);
 end loop;
end $$;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values
 ('site-media','site-media',false,26214400,array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm']);
create policy admin_media on storage.objects for all to authenticated
 using (bucket_id='site-media' and (select public.is_admin()))
 with check (bucket_id='site-media' and (select public.is_admin()));
create policy published_media on storage.objects for select to anon, authenticated using (
 bucket_id='site-media' and (
   exists(select 1 from public.pages p where p.media_path=name and p.published)
   or exists(select 1 from public.projects p where p.media_path=name and p.published)
   or exists(select 1 from public.news p where p.media_path=name and p.published)
   or exists(select 1 from public.gallery p where p.media_path=name and p.published)
   or exists(select 1 from public.team_members p where p.media_path=name and p.published)
   or exists(select 1 from public.partners p where p.media_path=name and p.published and p.approved)
   or exists(select 1 from public.success_stories p where p.media_path=name and p.published and p.approved)
 ));
commit;