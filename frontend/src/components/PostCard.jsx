import { useState } from "react";
import { FaHeart, FaRegComment, FaShareAlt, FaPlus } from "react-icons/fa";
import ModalComment from "./ModalComment";
import ModalPost from "./ModalPost";

const dummyPosts = [
  {
    id: 1,
    title: "Welcome to our amazing community!",
    author: "Community Admin",
    time: "5 hours ago",
    content: "This is the first post in our community...",
    likes: 15,
    comments: [
      { username: "User123", text: "So excited to be here!" },
      { username: "CommunityLover", text: "Hello everyone!" },
    ],
  },
  {
    id: 2,
    title: "Best practices for community engagement",
    author: "EngagementGuru",
    time: "3 hours ago",
    content: "What are your thoughts on engaging with others...",
    likes: 8,
    comments: [
      { username: "EngagementGuru", text: "Looking forward to everyone's feedback!" },
    ],
  },
];

export default function TopPosts() {
  const [dummyPosts2, setDummyPosts2] = useState(dummyPosts); // Correct initialization
  const [showPostModal, setShowPostModal] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setShowCommentModal(true);
  };

  const handleAddPost = (newPost) => {
    setDummyPosts2((prevPosts) => [newPost, ...prevPosts]); // Adds new post at the beginning
  };

  const handleAddComment = (comment) => {
    setDummyPosts2((prevPosts) =>
      prevPosts.map((post) =>
        post.id === selectedPost.id
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );
  };

  const handleLike = (postId) => {
    setDummyPosts2((prevPosts) => prevPosts.map((post) => post.id === postId ? {...post, likes: post.likes + 1} : post 
        ));
  };

  return (
    <div className="p-4 relative bg-cream mt-4 rounded-2xl">
      <h2 className="text-3xl font-bold text-purple-800 mb-4 font-kodchasan">Top Posts</h2>

      {dummyPosts2.map((post) => (
        <div
          key={post.id}
          onClick={() => handlePostClick(post)}
          className="border-2 border-purple-900 rounded-xl p-4 mb-4 cursor-pointer hover:shadow-md"
        >
          <h3 className="text-xl font-bold text-purple-900 mb-1">{post.title}</h3>
          <p className="text-sm text-purple-600 mb-2">By {post.author} · {post.time}</p>
          <p className="text-purple-700 mb-2">{post.content}</p>

          <div className="flex items-center gap-6 text-purple-700">
            <span onClick={() => handleLike(post.id)} className="flex items-center gap-1 cursor-pointer"><FaHeart /> {post.likes}</span>
            <span className="flex items-center gap-1"><FaRegComment /> {post.comments.length}</span>
            <span className="flex items-center gap-1"><FaShareAlt /> Share</span>
          </div>
        </div>
      ))}

      <button
        onClick={() => setShowPostModal(true)}
        className="absolute top-2 right-2 bg-purple-400 text-white text-xl p-3 rounded-full shadow-md hover:bg-purple-600 transition"
      >
        <FaPlus />
      </button>

      {showPostModal && <ModalPost onClose={() => setShowPostModal(false)} onPost={handleAddPost} />}
      {showCommentModal && selectedPost && (
        <ModalComment
          post={selectedPost}
          onClose={() => setSelectedPost(null) && setShowCommentModal(false)}
          onAddComment={handleAddComment}
        />
      )}
    </div>
  );
}
