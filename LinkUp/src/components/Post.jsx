// src/components/Post.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react';

function Post({ post }) {
  const { userProfile } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const isLiked = post.likes?.includes(userProfile?.uid);

  const handleLike = async () => {
    // Like functionality will be implemented with Firebase
    console.log('Like post:', post.id);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    console.log('Add comment:', commentText);
    setCommentText('');
  };

  return (
    <div className="post">
      <div className="post-header">
        <img 
          src={post.authorPhoto || '/default-avatar.png'} 
          alt={post.authorName}
          className="avatar"
        />
        <div className="post-author">
          <h4>{post.authorName}</h4>
          <p>{post.authorTitle}</p>
          <span className="post-time">
            {new Date(post.createdAt?.toDate()).toLocaleDateString()}
          </span>
        </div>
        <button className="post-options">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      <div className="post-stats">
        <span>{post.likes?.length || 0} likes</span>
        <span>{post.comments?.length || 0} comments</span>
      </div>

      <div className="post-actions">
        <button 
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          Like
        </button>
        <button 
          className="action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          <MessageCircle size={20} />
          Comment
        </button>
        <button className="action-btn">
          <Share size={20} />
          Share
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleComment} className="comment-form">
            <img 
              src={userProfile?.photoURL || '/default-avatar.png'} 
              alt="Your profile"
              className="avatar-small"
            />
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
            />
            <button type="submit" disabled={!commentText.trim()}>
              Post
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Post;