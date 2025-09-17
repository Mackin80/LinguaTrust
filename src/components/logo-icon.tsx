import { cn } from "@/lib/utils";
import React from "react";

const LogoIcon = ({ className }: { className?: string }) => (
    <svg
    viewBox="0 0 180 90"
    className={cn("w-auto h-10", className)}
    xmlns="http://www.w3.org/2000/svg"
  >
    <ellipse cx="90" cy="45" rx="90" ry="45" fill="#e0e0e0" />
    <path
      d="M45,55 V35 h8 v12.5 c0,4.14,3.36,7.5,7.5,7.5 s7.5,-3.36,7.5,-7.5 V35 h8 v20 h-8 v-2.5 c0,-4.14,-3.36,-7.5,-7.5,-7.5 s-7.5,3.36,-7.5,7.5 V55 h-8 z"
      fill="#004494"
    />
    <circle cx="56" cy="27" r="5" fill="#004494" />
    <path
      d="M85,55 h-8 v-20 h8 c6.627,0,12,5.373,12,12 v0 c0,6.627,-5.373,12,-12,12 z m0,-12 h-0 v4 h0 c2.21,0,4,-1.79,4,-4 s-1.79,-4,-4,-4 h0 v4 z"
      fill="#004494"
    />
     <path
      d="M105,35 h8 v20 h-8 z"
      fill="#004494"
    />
    <path
      d="M121,55 v-20 h16 v4 h-8 v12 h8 v4 z"
      fill="#004494"
    />
     <path
      d="M100,45 a15 10 0 1 0 30 0 a15 10 0 1 0 -30 0"
      fill="#e0e0e0"
    />
    <path
      d="M110,48 h12 v4 h-12 z"
      fill="#004494"
    />
  </svg>
);

export default LogoIcon;
