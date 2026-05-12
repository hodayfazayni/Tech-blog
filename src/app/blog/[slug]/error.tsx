"use client";

import Link from "next/link";

export default function Error(){
    return(
        <div className="flex flex-col justify-center items-center h-screen gap-4">
            <h1 className="text-4xl font-bold text-red-500">404 - Post Not Found</h1>
            <p className="text-lg text-gray-600">The post you are looking for does not exist.</p>
            <Link href="/blog" className="text-blue-500 hover:underline">Go back to Blog</Link>
        </div>
    )
}