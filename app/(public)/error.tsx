"use client";
import {Button} from "@/components/ui/button";
export default function PageError({reset}:{reset:()=>void}){return <div className="wrap page-content"><h1>Unable to load the page</h1><Button onClick={reset}>Try Again</Button></div>;}