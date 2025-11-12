// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { collection, query, orderBy, onSnapshot, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config.js';
import Post from '../components/Post.jsx';
import CreatePost from '../components/CreatePost.jsx';

function Home() {
  const { currentUser, userProfile } = useAuth();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const postsData = [];
      querySnapshot.forEach((doc) => {
        postsData.push({ id: doc.id, ...doc.data() });
      });
      setPosts(postsData);
    });

    return () => unsubscribe();
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="home">
        <div className="welcome-section">
          <h1>Welcome to LinkUp</h1>
          <p>Connect with professionals and grow your career</p>
          <div className="auth-buttons">
            <a href="/login" className="btn-primary">Sign In</a>
            <a href="/signup" className="btn-secondary">Join Now</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      <div className="feed">
        <CreatePost />
        <div className="posts">
          {posts.map(post => (
            <Post key={post.id} post={post} />
          ))}
          {posts.length === 0 && (
            <div className="no-posts">
              <p>No posts yet. Be the first to share something!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;