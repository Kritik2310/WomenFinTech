import { useState } from "react";

export default function ModalPost({ onClose, onPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (title && content) {
      const newPost = {
        id: Date.now(), // Unique ID for the new post
        title,
        content,
        author: "User123", // Static, can be dynamic based on the logged-in user
        time: "Just now",
        likes: 0,
        comments: [],
      };
      onPost(newPost); // Add the new post to the list
      onClose(); // Close the modal after submission
    }
  };

  return (
    <div className="fixed inset-0 bg-purple-100 bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-purple-200 p-6 rounded-xl w-[90%] max-w-md border-4 border-purple-800">
        <h2 className="text-xl font-semibold text-purple-700 mb-4">Create a Post</h2>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full border-3 border-purple-700 rounded-xl p-2 mb-4"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
          rows="4"
          className="w-full border-2 border-purple-700 rounded-xl p-2 mb-4"
        ></textarea>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1 rounded-xl bg-purple-100">Cancel</button>
          <button onClick={handleSubmit} className="px-4 py-1 rounded-xl bg-purple-700 text-black">Post</button>
        </div>
      </div>
    </div>
  );
}
