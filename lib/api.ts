export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

export async function fetchCommentsByPostId(id: string | number) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch comments for post ${id}`);
  }
  return (await res.json()) as Comment[];
}
