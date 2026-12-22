import { Link } from 'react-router-dom'

import { useApi } from '../hooks/useApi'
import PageTitle from '../components/PageTitle'

const formatDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function Blog() {
  const { data: posts } = useApi('/blog/')

  const featuredIndex = Math.max(0, posts.findIndex((post) => post.featured))
  const featuredPost = posts[featuredIndex]
  const remainingPosts = posts.filter((_, index) => index !== featuredIndex)
  const secondaryPosts = remainingPosts.slice(0, 2)
  const regularPosts = remainingPosts.slice(2)

  return (
    <>
      <PageTitle title="Blog" crumbs={['Blog']} />

      {/* Blog Hero Section */}
      <section id="blog-hero" className="blog-hero section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="blog-grid">
            {/* Main Featured Post */}
            {featuredPost && (
              <article className="blog-item main-feature" data-aos="fade-up">
                <img src={featuredPost.image} alt="Blog Image" className="img-fluid" />
                <div className="blog-content">
                  <div className="post-meta">
                    <span className="date">{formatDate(featuredPost.published_date)}</span>
                    <span className="category">{featuredPost.category}</span>
                  </div>
                  <h2 className="post-title">
                    <Link to="/blog-details" title={featuredPost.title}>
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="post-excerpt">{featuredPost.excerpt}</p>
                </div>
              </article>
            )}

            {/* Secondary Featured Posts */}
            <div className="secondary-features">
              {secondaryPosts.map((post, i) => (
                <article
                  className="blog-item"
                  data-aos="fade-up"
                  data-aos-delay={100 + i * 100}
                  key={post.id ?? post.slug}
                >
                  <img src={post.image} alt="Blog Image" className="img-fluid" />
                  <div className="blog-content">
                    <div className="post-meta">
                      <span className="date">{formatDate(post.published_date)}</span>
                      <span className="category">{post.category}</span>
                    </div>
                    <h3 className="post-title">
                      <Link to="/blog-details" title={post.title}>
                        {post.title}
                      </Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>

            {/* Regular Posts Grid */}
            <div className="regular-posts">
              {regularPosts.map((post, i) => (
                <article
                  className="blog-item"
                  data-aos="fade-up"
                  data-aos-delay={300 + i * 100}
                  key={post.id ?? post.slug}
                >
                  <img src={post.image} alt="Blog Image" className="img-fluid" />
                  <div className="blog-content">
                    <div className="post-meta">
                      <span className="date">{formatDate(post.published_date)}</span>
                      <span className="category">{post.category}</span>
                    </div>
                    <h3 className="post-title">
                      <Link to="/blog-details" title={post.title}>
                        {post.title}
                      </Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* /Blog Hero Section */}

      {/* Blog Posts Section */}
      <section id="blog-posts" className="blog-posts section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            {posts.map((post) => (
              <div className="col-lg-4" key={post.id ?? post.slug}>
                <article>
                  <div className="post-img">
                    <img src={post.image} alt="" className="img-fluid" />
                  </div>

                  <p className="post-category">{post.category}</p>

                  <h2 className="title">
                    <Link to="/blog-details">{post.title}</Link>
                  </h2>

                  <div className="d-flex align-items-center">
                    {post.author_image && (
                      <img
                        src={post.author_image}
                        alt=""
                        className="img-fluid post-author-img flex-shrink-0"
                      />
                    )}
                    <div className="post-meta">
                      <p className="post-author">{post.author}</p>
                      <p className="post-date">
                        <time dateTime={post.published_date}>{formatDate(post.published_date)}</time>
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* /Blog Posts Section */}

      {/* Pagination 2 Section */}
      <section id="pagination-2" className="pagination-2 section">
        <div className="container">
          <div className="d-flex justify-content-center">
            <ul>
              <li><a href="#"><i className="bi bi-chevron-left"></i></a></li>
              <li><a href="#">1</a></li>
              <li><a href="#" className="active">2</a></li>
              <li><a href="#">3</a></li>
              <li><a href="#">4</a></li>
              <li>...</li>
              <li><a href="#">10</a></li>
              <li><a href="#"><i className="bi bi-chevron-right"></i></a></li>
            </ul>
          </div>
        </div>
      </section>
      {/* /Pagination 2 Section */}
    </>
  )
}
