import { cn } from "@/lib/utils";
import React from "react";

const VisaIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 750 471"
    className={cn("w-16", className)}
  >
    <g fill="none" fillRule="evenodd">
      <path fill="#2566AF" d="M481.5 471L306 0h119l175.5 471z" />
      <path
        fill="#E2B222"
        d="M750 471L588.5 0h-96L322 471h95l42-121h124l-25.5 121z"
      />
      <path
        fill="#2566AF"
        d="M298.5 471L232 291l-25.5-70.5L149 471h-92L232.5 0h86L143 471z"
      />
    </g>
  </svg>
);

export default VisaIcon;
