'use client'
import { LinkIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

export default function ShareLinkButton() {
    const [clicked, setClicked] = useState(false)


    const handleClick = () => {
        navigator.clipboard.writeText(window.location.href)
        setClicked(true)
    }
    return (
        <button onClick={handleClick}
            className="border flex gap-1 items-center px-2 py-1 cursor-pointer rounded
             text-slate-500 text-sm 
             hover:bg-orange-100 hover:text-slate-700 
        ">
            <LinkIcon className="h-4 w-4" />
            {clicked ? 'Link Copied' : "share Link"}
        </button>
    )
}

