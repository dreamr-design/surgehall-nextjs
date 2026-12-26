import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const dynamicParams = false;

export const metadata = {
  title: "The Zone Report: training notes from Surgehall Athletic Club",
  description: "Notes from the Surgehall coaches on heart-rate training, strength blocks, Ride playlists, mobility and the first month on the floor.",
};

// A static export refuses a dynamic route with no pages, so a blog of one list page writes it here as page 1
export function generateStaticParams() {
  const pages = listPages();
  return (pages.length > 1 ? pages.slice(1) : pages).map((page) => ({ number: String(page.number) }));
}

export default async function BlogPage({ params }) {
  const { number } = await params;
  return <PostList {...listPages()[Number(number) - 1]} />;
}
