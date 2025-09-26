import { Comment } from "@/lib/api";

export default function CommentItem({ c }: { c: Comment }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: 12, borderRadius: 8, marginBottom: 8 }}>
      <strong>{c.name}</strong>
      <div style={{ fontSize: 12, color: '#666' }}>{c.email}</div>
      <p>{c.body}</p>
    </div>
  );
}
