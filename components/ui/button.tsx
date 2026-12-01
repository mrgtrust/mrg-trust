import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import {cn} from "@/lib/utils";
const button = cva("button", {variants:{variant:{primary:"button-primary",gold:"button-gold",outline:"button-outline",quiet:"button-quiet"}},defaultVariants:{variant:"primary"}});
export function Button({asChild,variant,className,...props}:ComponentProps<"button"> & VariantProps<typeof button> & {asChild?:boolean}) {
 const Component=asChild?Slot.Root:"button";
 return <Component className={cn(button({variant}),className)} {...props}/>;
}