"use client"

import Link from "next/link"

const blogs = [
  {
    id: "1",
    title: "KNOW OUR STORY",
    date: "07 June, 2025",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: "2",
    title: "BEHIND THE DESIGNS",
    date: "12 June, 2025",
    image: "/placeholder.svg?height=400&width=400",
  },
]

export function BlogSection() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">RECENT BLOGS</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {blogs.map((blog) => (
            <Link key={blog.id} href={`/blog/${blog.id}`} className="group cursor-pointer">
              <div className="mb-4 overflow-hidden rounded-lg aspect-square">
                <img
                  src={blog.image || "/placeholder.svg"}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <p className="text-sm text-muted-foreground mb-2">{blog.date}</p>
              <h3 className="text-xl font-bold group-hover:text-accent transition">{blog.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
