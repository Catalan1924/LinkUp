// src/pages/Profile.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Edit, MapPin, Briefcase, Mail } from 'lucide-react';

function Profile() {
  const { userProfile, currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: userProfile?.displayName || '',
    title: userProfile?.title || '',
    company: userProfile?.company || '',
    location: userProfile?.location || '',
    about: userProfile?.about || ''
  });

  const handleSave = async () => {
    try {
      const userRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userRef, formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!userProfile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile">
      <div className="profile-header">
        <div className="cover-photo"></div>
        <div className="profile-info">
          <img 
            src={userProfile.photoURL || '/default-avatar.png'} 
            alt="Profile"
            className="profile-avatar"
          />
          <div className="profile-details">
            {isEditing ? (
              <input
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleChange}
                className="edit-input"
              />
            ) : (
              <h1>{userProfile.displayName}</h1>
            )}
            
            {isEditing ? (
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="edit-input"
                placeholder="Job Title"
              />
            ) : (
              <p className="profile-title">{userProfile.title}</p>
            )}
            
            <div className="profile-meta">
              <span className="meta-item">
                <MapPin size={16} />
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="edit-input small"
                    placeholder="Location"
                  />
                ) : (
                  userProfile.location || 'Add location'
                )}
              </span>
              <span className="meta-item">
                <Briefcase size={16} />
                {isEditing ? (
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="edit-input small"
                    placeholder="Company"
                  />
                ) : (
                  userProfile.company
                )}
              </span>
              <span className="meta-item">
                <Mail size={16} />
                {currentUser.email}
              </span>
            </div>
          </div>
        </div>
        
        <div className="profile-actions">
          {isEditing ? (
            <div className="edit-actions">
              <button onClick={handleSave} className="btn-primary">
                Save
              </button>
              <button onClick={() => setIsEditing(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="btn-primary">
              <Edit size={16} />
              Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h3>About</h3>
          {isEditing ? (
            <textarea
              name="about"
              value={formData.about}
              onChange={handleChange}
              className="edit-textarea"
              placeholder="Tell us about yourself..."
              rows="4"
            />
          ) : (
            <p>{userProfile.about || 'No about information yet.'}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;