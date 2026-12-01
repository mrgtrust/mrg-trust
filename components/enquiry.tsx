"use client";
import {useState} from "react";
import Link from "next/link";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {enquirySchema,type EnquiryKind} from "@/lib/forms";
import {Button} from "./ui/button";

const schema=enquirySchema.extend({consent:z.boolean().refine(value=>value,"Please agree to the privacy terms.")});
export function Enquiry({kind="contact",label}: {kind?:EnquiryKind;label?:string}){
 const {register,handleSubmit,reset,formState:{errors,isSubmitting}}=useForm({resolver:zodResolver(schema),defaultValues:{name:"",email:"",phone:"",organization:"",message:"",website:"",consent:false}});
 const [result,setResult]=useState("");
 return <form className="form" onSubmit={handleSubmit(async data=>{
  setResult("");
  try{
   const response=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,kind})});
   const {message}=await response.json();
   setResult(message);
   if(response.ok)reset();
  }catch{setResult("Unable to submit. Please try again or contact us directly.");}
 })} noValidate>
  <div className="field-pair"><label>Name<input autoComplete="name" required maxLength={120} aria-invalid={!!errors.name} {...register("name")}/><small>{errors.name?.message}</small></label><label>Email<input type="email" autoComplete="email" required maxLength={254} aria-invalid={!!errors.email} {...register("email")}/><small>{errors.email?.message}</small></label></div>
  <div className="field-pair"><label>Phone (optional)<input type="tel" autoComplete="tel" maxLength={40} aria-invalid={!!errors.phone} {...register("phone")}/><small>{errors.phone?.message}</small></label>{kind==="csr"&&<label>Organisation (optional)<input autoComplete="organization" maxLength={200} {...register("organization")}/></label>}</div>
  <label>{label ?? "Message"}<textarea rows={4} required maxLength={4000} aria-invalid={!!errors.message} {...register("message")}/><small>{errors.message?.message}</small></label>
  <label className="form-trap" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" {...register("website")}/></label>
  <label className="check"><input type="checkbox" aria-invalid={!!errors.consent} {...register("consent")}/><span>I agree to the <Link href="/privacy">Privacy Policy</Link>.<small>{errors.consent?.message}</small></span></label>
  <Button disabled={isSubmitting}>{isSubmitting?"Sending…":kind==="volunteer"?"Submit Application":"Send Enquiry"}</Button>
  <p role="status" aria-live="polite">{result}</p>
 </form>;
}