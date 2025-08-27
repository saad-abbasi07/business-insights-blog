import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import Link from "next/link";

export default async function Home() {
  await connectDB();
  const posts = await Post.find().sort({ createdAt: -1 });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="page-header">
        <div className="container py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Business Insights
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Expert analysis and strategic perspectives for modern business leaders
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                href="/admin"
                className="btn btn-primary btn-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
                Admin Panel
              </Link>
              {posts.length > 0 && (
                <Link
                  href={`/post/${posts[0]._id}`}
                  className="btn btn-secondary btn-lg"
                >
                  Latest Post
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container section-spacing">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600 mb-6">
                Start sharing your thoughts and ideas with the world.
              </p>
              <Link
                href="/admin"
                className="btn btn-primary"
              >
                Create Your First Post
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Posts Stats */}
            <div className="mb-12">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      {posts.length}
                    </div>
                    <div className="text-sm text-gray-600">
                      {posts.length === 1 ? 'Post Published' : 'Posts Published'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">
                      {new Set(posts.map(post => post.author)).size}
                    </div>
                    <div className="text-sm text-gray-600">
                      {new Set(posts.map(post => post.author)).size === 1 ? 'Author' : 'Authors'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-1">
                      {posts.length > 0 ? new Date(posts[0].createdAt).getFullYear() : new Date().getFullYear()}
                    </div>
                    <div className="text-sm text-gray-600">
                      Latest Year
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Post */}
            {posts.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Post</h2>
                <div className="card hover-lift hover-shadow">
                  <div className="card-body">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="badge badge-info">Featured</span>
                          <span className="text-sm text-gray-500">
                            {new Date(posts[0].createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                          {posts[0].title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                          {posts[0].content}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-gray-500">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            By {posts[0].author}
                          </div>
                          <Link
                            href={`/post/${posts[0]._id}`}
                            className="btn btn-primary"
                          >
                            Read Full Article
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* All Posts Grid */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">All Posts</h2>
                <div className="text-sm text-gray-500">
                  {posts.length} {posts.length === 1 ? 'post' : 'posts'} total
                </div>
              </div>
              
              <div className="grid-responsive">
                {posts.map((post, index) => (
                  <article
                    key={post._id}
                    className="card hover-lift hover-shadow group"
                  >
                    <div className="card-body">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                          #{String(index + 1).padStart(2, '0')}
                        </span>
                        <time className="text-xs text-gray-500">
                          {new Date(post.createdAt).toLocaleDateString()}
                        </time>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {post.content}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-xs text-gray-500">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          {post.author}
                        </div>
                        
                        <Link
                          href={`/post/${post._id}`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium group-hover:underline transition-colors duration-200"
                        >
                          Read more →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container py-8">
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Professional Blog. Built with Next.js and Tailwind CSS.
            </p>
            <div className="flex items-center justify-center gap-4 mt-4">
              <Link
                href="/admin"
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-200"
              >
                Admin Panel
              </Link>
              <span className="text-gray-300">•</span>
              <span className="text-sm text-gray-500">
                {posts.length} {posts.length === 1 ? 'Post' : 'Posts'} Published
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
