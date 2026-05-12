import Link from "next/link";

export default async function Blog(){
    const res = await fetch("http://localhost:3000/api/posts");
    const posts = await res.json();
    console.log(posts)

    return(
        <div className="flex flex-wrap justify-center items-center h-screen gap-1">
            {posts.map((post: any) => (
                <div className="bg-blue-100 p-4 rounded-lg" key={post.id}>
                    <h2 className="text-2xl font-bold text-blue-300">{post.title}</h2>
                    <p className="text-blue-600">{post.content} <Link href={`/blog/${post.slug}`} className="text-blue-500 hover:underline">more</Link></p>
                </div>
            ))}
        </div>
    )
}