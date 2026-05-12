import { NextResponse } from "next/server";
import { title } from "process";

const data = [
    {
        id: 1,
        slug: "Next.js",
        title: "Next.js 13 Released",
        content: "Next.js 13 has been released with exciting new features and improvements. It includes enhanced performance, improved developer experience, and new capabilities for building modern web applications."
    },
    {
        id: 2,
        slug: "React.js",
        title: "Introducing React 18",
        content: "React 18 introduces a new rendering engine, automatic batching, and improved performance."
    }
];

export function GET(){
    return NextResponse.json(data);
};

