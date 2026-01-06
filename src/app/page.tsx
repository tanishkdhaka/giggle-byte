import fs from 'fs';
import Image from 'next/image';
import path from 'path';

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

export default async function Home() {
  // Fetch blogs data
  const filePath = path.join(process.cwd(), 'public', 'blogs.json');
  const blogsData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  const blogs: Blog[] = blogsData.blogs;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col min-h-screen bg-zinc-50 font-sans dark:bg-black p-4">
        <h1 className="text-2xl font-bold text-center mb-6">BlogBytes</h1>
        <div className="space-y-6"> 

          {blogs.map((blog) => (
            <div key={blog.id} className="p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800">
              <Image src={blog.image} alt={blog.slug} height={300} width={300} />
              <h2 className="text-xl font-semibold">{blog.title}</h2>
              <p className="text-sm text-gray-500">{new Date(blog.date).toLocaleDateString()}</p>
              <p  className="mt-2 text-gray-700 dark:text-gray-300 w-50ch">{`${blog.description.substring(0, 20)}`}</p>
              <a
                href={`/${blog.slug}`}
                className="text-blue-500 hover:underline mt-2 inline-block"
              >
                  <p>{blog.comments} Comments</p>
              
                Read More
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}