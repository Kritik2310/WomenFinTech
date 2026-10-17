import CWelcome from "@/components/CWelcome";
import { useState } from "react";
import RulesCard from "@/components/RulesCard";
import ModalComment from "@/components/ModalComment";
import ModalPost from "@/components/ModalPost";
import PostCard from "@/components/PostCard";
export default function CommunityModule() {
    
    return (
        <div className="p-4 font-kodchasan bg-purple-300 rounded-2xl min-h-screen">
            <CWelcome />
            <RulesCard />
            <PostCard />
        </div>
    )
}