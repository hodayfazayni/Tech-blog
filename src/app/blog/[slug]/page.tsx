export default async function Slug(
    { params }: { 
        params: Promise<{ slug: string }> 
    }
){
    const slug = await params;
    const data = await fetch("http://localhost:3000/api/posts");
    const posts = await data.json();
    const post = posts.find((post: any) => post.slug === slug.slug);

    return(
        <div className="flex flex-col justify-center items-center h-screen gap-4">
            <h1 className="text-4xl font-bold text-blue-300">Post: {post.title}</h1>
            <p className="text-blue-600 text-center"> {post.content}</p>
        </div>
    )
}