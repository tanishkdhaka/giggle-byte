
import { promises as fs } from "fs";
import Image from "next/image";
import { Metadata } from "next";

async function getData() {
  const path = process.cwd() + "/public/blogs.json";
  const file = await fs.readFile(path, "utf8");
  const data = JSON.parse(file);
   
  return data;
}

interface Blog {
  id: string
  title: string;
  slug: string;
  date: string;
  updated_at: string;
  status: string;
  content: string;
  keywords: string[];
  description: string;
  image: string;
  category: string;
  comments: number;
  comments_list: Array<{
    user: string;
    comment: string;
    date: string;
  }>;

     
}
export async function generateMetadata(context: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await context.params;
  const data = await getData();
  const blog: Blog | undefined = data.blogs.find((b: Blog) => b.slug === slug);
  if (!blog) {
    return {};
  }
  const metadata = {
    title: blog.title,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
      images: [
        {
          url: blog.image,
          width: 800,
          height: 600,
          alt: blog.title,
        },
      ],
    },
  };

  return {
    title: metadata.title,
    description: metadata.description,
    openGraph: {
      title: metadata.openGraph.title,
      description: metadata.openGraph.description,
      images: metadata.openGraph.images,
    },
  };
}

 async function page( context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const data = await getData();
 




console.log(data.blogs);

  return (
    <div>
      <h1>Blog Slug: {slug}</h1>
      {data.blogs
        .filter((blog: Blog) => blog.slug === slug)
        .map((blog: Blog) => (
          <div key={blog.id}>
           <h2>{blog.title}</h2>
           <Image src={blog.image} alt={blog.slug} height={300} width={300} />
            <p>{blog.content}</p>
            <div>
              {blog.comments_list.map((comment, index) => (
                <div key={index}>
                  <div>
                    <strong>{comment.user}:</strong> {comment.comment} (
                    {new Date(comment.date).toLocaleDateString()})
                  </div>
                </div>
              ))} 
            
            </div>
      
          </div>
        ))}
    </div>
  )
}

export default page