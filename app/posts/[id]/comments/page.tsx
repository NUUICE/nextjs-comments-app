import CommentItem from "@/components/CommentItem";
import { fetchCommentsByPostId } from "@/lib/api";

type Props = { params: { id: string } };

export const dynamicParams = true;

export default async function CommentsPage({ params }: Props) {
  const { id } = params;
  const comments = await fetchCommentsByPostId(id);

  return (
    <main style={{ padding: 20 }}>
      <h1>Comments of Post #{id}</h1>
      {comments.length === 0 ? (
        <p>No comments for this post.</p>
      ) : (
        comments.map((c) => <CommentItem key={c.id} c={c} />)
      )}
    </main>
  );
}
