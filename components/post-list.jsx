export default function PostList({ posts, paginator }) {
  return (
<main id="main">
    <section className="page-hero dark">
      <span className="reg reg--tr" aria-hidden="true">+</span>
      <div className="wrap">
        <p className="kicker">The Zone Report</p>
        <h1>Notes from the <span className="slant">floor.</span></h1>
        <p className="lead">The Surgehall coaches write down what they teach: heart-rate training, strength blocks, playlists, mobility, and how to survive your first month. A new post every six weeks or so, on a Tuesday.</p>
      </div>
    </section>
    <div className="zonebar"></div>

    <section className="section" aria-label="Latest posts">
      <div className="wrap">
        <div className="posts">
          {posts.map((post) => (
            <article key={post.slug} className="post-card">
              <a className="post-card__media" href={post.url} tabIndex="-1"><img src={post.cover} alt={post.alt} width="800" height="500" loading="lazy" /></a>
              <div className="post-card__body">
                <div className="meta"><span>Zone Report</span><span>{post.date}</span></div>
                <h2><a href={post.url}>{post.title}</a></h2>
                <p>{post.description}</p>
                <p className="post-card__by">From the Surgehall coaches</p>
              </div>
            </article>
          ))}
        </div>

        <nav className="pagination" aria-label="Blog pages">
          {paginator.prev && (<><a className="pagination__step" href={paginator.prev}>&larr; Newer</a></>)}{' '}
          {paginator.next && (<><a className="pagination__step" href={paginator.next}>Older &rarr;</a></>)}
        </nav>
      </div>
    </section>
  </main>
  );
}
