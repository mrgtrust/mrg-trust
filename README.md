# MRG Trust

A Next.js App Router website for MRG Trust — Compassion in Action. The public site runs without database credentials using the supplied organisation details and launch content. Supabase adds editorial publishing, private enquiries, administrator login and media storage.

## Local development

Use Node.js 22 or a newer supported LTS release and npm.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. Use `npm run lint`, `npm run typecheck` and `npm run build` to verify changes. Use `npm start` to serve the production build locally.

## Supabase setup

1. Create a Supabase project. Run [supabase/schema.sql](supabase/schema.sql) once against the new project in the SQL Editor. It creates all tables, indexes, policies, category records and the private `site-media` bucket. Apply later schema edits as migrations.
2. Copy your Project URL and publishable key from the Connect dialog. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`. No service-role key is needed.
3. In Authentication → Users, create and confirm a user for the administrator. Disable public sign-ups if the Supabase project is dedicated to this website. Copy the user's UUID and run the following from the SQL Editor with the actual ID.
   
   ```sql
   insert into public.admin_users (user_id) values ('ADMIN_USER_UUID');
   ```

4. Restart the application. Sign in at `/admin` with this user's email and password. Each row in `admin_users` grants full editorial and enquiry access. Remove the row to revoke access. Admin users cannot grant this role through the website.
5. Submit a test contact, volunteer and CSR enquiry. Verify the corresponding inbox receives each message and update its status. Publish a test project or news item and verify its detail page, then unpublish it and verify it disappears. Delete test content from the admin dashboard.

## Editing content

- **Website Pages** edits the built-in public page titles, introductions, bodies and banner media. Choose the page from the Page key list. The homepage uses its published title, summary, body and hero media. Built-in public text remains available when a page has no published override.
- **Website Contact & Donation Settings** uses the title as an internal label, Summary for the email, Content for the phone, and the dedicated fields for the verified address, official social links and secure donation URL. Publish this record to display the changes. The address enables the Google Maps embed. The donation URL should point to an official payment page. Until one is provided, the page directs visitors to Contact Us.
- **Projects** and **News & Updates** use their slugs for public detail pages. Project slugs `partners` and `upcoming` are reserved. Keep established slugs stable when editing published records.
- **Impact Statistics** requires an administrator to verify the total before publishing. Record the scope or reporting period in Summary. **Project Partners** and **Success Stories** require permission before publication. A story's Summary can identify its approved programme or business category. Use Content for the journey and Outcome for the results.
- **Gallery** supports image and video files or editorially approved HTTPS video links. Add a caption in Summary and a description for screen readers. Add captions to video recordings before uploading or use a captioned video host. Accepted uploads include JPEG, PNG, WebP, AVIF, MP4 and WebM up to 25 MB. Unpublished uploads are private. Replacing a file or deleting a record can leave unused private Storage objects. Supabase administrators can remove unreferenced files through Storage.
- **Enquiries** are saved to separate inboxes in the admin dashboard. Public users may submit but cannot read enquiries. Online submissions require Supabase. The form uses a honeypot and database throttling by email. Use infrastructure-level rate limiting or bot protection if site traffic requires it.
- The supplied logo is stored at `public/images/mrg-logo.png`. The programme and hero stock visuals are generated illustrations of fictional scenes and carry a visible label. Gallery and story records start empty.

## Vercel deployment

1. Commit the project to a repository and import it in Vercel as a Next.js project. Use the project root and the default Next.js build settings.
2. Configure the two Supabase environment variables and set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin, without a trailing slash. Add the same public URL to the Supabase Authentication URL configuration. Use a separate Supabase project for previews with test data.
3. Deploy and verify the homepage, sitemap, published detail pages, form submissions and admin sign-in. The default giving path uses enquiries until a verified donation destination is published.
4. Review and publish the final privacy and terms text and supplied organisational content before launch. Confirm that impact claims, beneficiary imagery, partner logos and office details have the appropriate evidence or permission.

See the [Supabase Next.js authentication guide](https://supabase.com/docs/guides/auth/server-side/nextjs) and [Vercel Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Visual references and illustrations


The built-in ImageGen tool produced the site illustrations saved in `public/images`. These are the prompts used.

- **Focus cards** — Photorealistic natural editorial NGO website assets, one seamless-edge 3 columns by 2 rows contact sheet of six DISTINCT photographs of fictional Indian community development scenes. No borders, gutters, collage overlays, lettering, logos or watermarks. Equal rectangular panels with exactly straight boundaries on thirds horizontally and half vertically, for cropping. Top row: women in colorful Indian clothing learning together in a community courtyard (hero photo, warm light, expressive candid, people centered); young adult hands working at vocational tailoring workshop; woman entrepreneur arranging wares in a local shop. Bottom row: students at a bright Indian classroom reading books; women working with plants at a small nursery; community volunteers meeting under a tree. Human, respectful, documentary composition, rich natural colors.
- **Hero** — Photorealistic natural editorial photograph, wide landscape website hero, fictional Indian community education workshop in a shaded outdoor sandstone courtyard. Three adult Indian women, dressed in naturally colorful cotton clothes, listening and discussing with open notebooks, relaxed authentic expressions, group clustered in the right half, central woman in deep mustard and green clearly visible at right center, daylight, a few foliage accents, soft environment in the left half suitable for dark overlay and headline. Candid respectful style, realistic details. No text, logos, borders or watermarks.

## Organisation and programme references

The MRG Trust About page and founding details draw on the [public MRG Trust profile](https://mrg-trust.lovable.app/about). The programme cards show representative images. Credits for licensed photographs are collected below the card grid. Add approved MRG Trust projects through the CMS.

## Additional scheme illustrations

The built-in ImageGen tool produced eight distinct scheme illustrations and one About page banner. The final image files are stored in `public/images` as `scheme-*.webp` and `about-community.webp`.

Prompt used:

> Create a photorealistic editorial contact sheet of exactly nine completely distinct representative scenes for an Indian NGO website. Strict equal 3 columns by 3 rows, perfectly straight boundaries at thirds, zero gutters, zero frames, no typography, logos, watermarks or collaged details. Each image must crop into a square separately, with recognizable central subject. Row one left to right: rural Indian young adults learning to use basic hand tools in a vocational centre; adult learners practising computer skills in a modest Indian training lab; an Indian street vendor arranging produce at an urban market. Row two: aspiring Indian small business owners reviewing sample products around a table; an apprentice learning mechanical assembly from a technician in a workshop; rural Indian trainees learning electrical trades safely in a vocational lab. Row three: adult learners programming a tabletop training robot with a teacher in a bright Indian skills lab; advanced garment machinery and a worker carefully examining blue fabric in an Indian workshop; an Indian neighbourhood community meeting outdoors in Shri Ganganagar, with adults listening and sharing ideas. Documentary look, warm natural daylight, varied shot sizes and distinct visual palettes. Fictional people and settings, no official branding or claim of real programme participation.

### UPSDM project card

The description draws on the [Uttar Pradesh Skill Development Mission](https://upsdm.gov.in/Home/Index). Its representative image was generated with the built-in ImageGen tool and saved as `public/images/scheme-upsdm.webp`.

> Landscape 3:2 photorealistic editorial illustration for an Uttar Pradesh Skill Development Mission scheme card. A fictional vocational training workshop in Uttar Pradesh, India, with two young adult trainees and an instructor practicing quality checks on a small automotive component using a measuring caliper at a workbench. Center the people and component so they remain visible in a wide card crop. Natural daylight, authentic modest workshop, safe stationary equipment, believable candid documentary photography. No text, signage, logos, watermarks, or claim of actual scheme participation.

### Rajasthan skills programmes and NABARD

The Rajasthan programme descriptions use the [Rajasthan Economic Review 2024–25](https://finance.rajasthan.gov.in/docs/budget/statebudget/2025-2026/EconomicReviewE.pdf#page=252). NABARD’s rural training and livelihoods description uses its [programme overview](https://www.nabard.org/auth/writereaddata/tender/pub_0403251122181398.pdf#page=8).

### RSLDC and NABARD card illustrations

The built-in ImageGen tool created the representative images saved as `public/images/scheme-rsldc-samarth.webp`, `scheme-rajkvik.webp`, `scheme-mmkvy.webp` and `scheme-nabard.webp`.

> Create a 2 by 2 contact sheet of four distinct photorealistic documentary-style representative photographs for Indian vocational training and rural livelihoods. Four equal rectangular panels with exact clean vertical and horizontal boundaries at 50%, no gutters, no frames, no lettering or logos. Upper left (RSLDC SAMARTH): an adult vocational instructor helping a small mixed group of adult learners practise garment alterations on sewing machines in a modest Rajasthan community training centre; inclusive, respectful scene. Upper right (RAJKViK employment-linked skills): a young adult trainee in a Rajasthan workshop learning bench assembly and quality inspection from an employer mentor, part held stationary and workwear appropriate. Lower left (MMKVY umbrella programme): wider view of a Rajasthan vocational centre with adult trainees and a trainer working together on safe low-voltage electrical practice boards at training benches; training environment, composition distinctly different from other panels. Lower right (NABARD rural livelihoods): adult women from a fictional Rajasthan rural self-help group learning to package and weigh locally produced millet at a village enterprise workshop, with plain unbranded pouches. Each panel independently readable when cropped wide for a website card. Natural lighting, credible people and tools, no claiming the subjects are real scheme participants.
