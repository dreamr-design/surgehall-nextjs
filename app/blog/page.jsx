import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const metadata = {
  title: "The Zone Report: training notes from Surgehall Athletic Club",
  description: "Notes from the Surgehall coaches on heart-rate training, strength blocks, Ride playlists, mobility and the first month on the floor.",
};

export default function Blog() {
  return <PostList {...listPages()[0]} />;
}
