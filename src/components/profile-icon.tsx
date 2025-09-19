
import { cn } from "@/lib/utils";
import { User } from "lucide-react";
import React from "react";

const ProfileIcon = ({ className }: { className?: string }) => (
    <div className={cn("rounded-full bg-primary/10 p-4 border-2 border-primary text-primary", className)}>
        <User className="w-12 h-12" />
    </div>
);

export default ProfileIcon;
