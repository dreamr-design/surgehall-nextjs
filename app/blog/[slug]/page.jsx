import { allPosts, getPost } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { title, description } = getPost((await params).slug);
  return { title, description };
}

export default async function Post({ params }) {
  const post = getPost((await params).slug);
  return (
<main id="main">
    <article className="post">
      <header className="page-hero post-head dark">
        <span className="reg reg--tr" aria-hidden="true">+</span>
        <div className="wrap">
          <p className="kicker">The Zone Report</p>
          <h1>{post.title}</h1>
          <p className="post-meta"><span>From the Surgehall coaches</span><span>{post.date}</span></p>
        </div>
      </header>
      <div className="zonebar"></div>

      <div className="wrap post-wrap">
        <figure className="post-lead">
          <img src={post.cover} alt={post.alt} width="800" height="500" />
        </figure>

        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />

        <a className="post-back" href="/blog/"><span className="arr" aria-hidden="true">&larr;</span> Back to The Zone Report</a>
      </div>
    </article>
  </main>
  );
}
