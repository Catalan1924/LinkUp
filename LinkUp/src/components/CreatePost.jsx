// src/components/CreatePost.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Image, Video, Calendar } from 'lucide-react';

function CreatePost() {
  const { userProfile } = useAuth();
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      await addDoc(collection(db, 'posts'), {
        content,
        authorId: userProfile?.uid,
        authorName: userProfile?.displayName,
        authorPhoto: userProfile?.photoURL,
        authorTitle: userProfile?.title,
        createdAt: new Date(),
        likes: [],
        comments: []
      });
      setContent('');
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  return (
    <div className="create-post">
      <div className="post-input">
        <img 
          src={userProfile?.photoURL || '/default-avatar.png'} 
          alt="Profile" 
          className="avatar"
        />
        <form onSubmit={handleSubmit} className="post-form">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share something with your network..."
            rows="3"
          />
          <div className="post-actions">
            <div className="action-buttons">
              <button type="button" className="action-btn">
                <Image size={20} />
              </button>
              <button type="button" className="action-btn">
                <Video size={20} />
              </button>
              <button type="button" className="action-btn">
                <Calendar size={20} />
              </button>
            </div>
            <button type="submit" className="post-btn">
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;