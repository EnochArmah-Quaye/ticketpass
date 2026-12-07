"use client"

import { useState } from "react";
import AuthHeader from "@/components/auth/AuthHeader";
import { Role } from "@/lib/auth-types";
import HeroPanel from "@/components/auth/HeroPanel";
import AuthFormPanel from "@/components/auth/AuthFormPanel";

export default function LoginRegisterPage() {

    const[selectedRole, setSelectedRole] = useState<Role>("attendee");

    return (
        <div className="bg-surface-container-low font-body-md text-on-surface antialiased 
        min-h-screen flex flex-col justify-between 
        selection:bg-primary-container selection:text-white">
            <AuthHeader/>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 
            lg:px-8 py-6 lg:py-10 flex items-center justify-center">
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 rounded-2xl 
                lg:rounded-3xl shadow-2xl bg-surface-container-lowest border 
                border-surface-container-high overflow-hidden">
                    <HeroPanel selectedRole={selectedRole}/>
                    <AuthFormPanel selectedRole={selectedRole} onRoleChange={setSelectedRole}/>
                </div>
            </main>
        </div>
    );
}