import { useState } from "react";

export default function ModalComment({ post, onClose, onAddComment }) {
  const [newComment, setNewComment] = useState("");

  const handleComment = () => {
    if (newComment) {
      const comment = {
        username: "User123", // Static username, can be dynamic based on logged-in user
        text: newComment,
      };
      onAddComment(comment); // Add comment to the post
      setNewComment("");
    }
  };

  return (
    <div className="fixed inset-0 bg-purple-300 bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-purple-100 p-6 rounded-xl w-[90%] max-w-md border-4 border-purple-700">
        <h2 className="text-xl font-semibold text-purple-800 mb-4">Comments on: {post.title}</h2>

        <div className="space-y-2 max-h-48 overflow-y-auto mb-4">
          {post.comments.map((c, i) => (
            <div key={i} className="text-purple-700 border-b pb-1">
              <span className="font-bold">{c.username}</span>: {c.text}
            </div>
          ))}
        </div>

        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write your comment..."
          rows="3"
          className="w-full border border-purple-400 rounded p-2 mb-2"
        ></textarea>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1 rounded bg-purple-500">Close</button>
          <button onClick={handleComment} className="px-4 py-1 rounded bg-purple-600 text-white">Post</button>
        </div>
      </div>
    </div>
  );
}
