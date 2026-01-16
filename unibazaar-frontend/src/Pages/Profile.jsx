import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from "../supabaseClient"; 
import './Profile.css';
import { FaUserCircle, FaSignOutAlt, FaBoxOpen, FaHeart, FaTrash, FaPlus, FaArrowLeft } from 'react-icons/fa';
import { IoGameControllerOutline } from "react-icons/io5";

export default function Profile({ user }) {
  const navigate = useNavigate();
  
  const userName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || "Student";
  
  const [view, setView] = useState("main"); 
  const [myItems, setMyItems] = useState([]);
  const [loading, setLoading] = useState(false);
useEffect(() => {
  if (view === "listings" && user?.id) {
    fetchMyListings();
  }
}, [view, user?.id]); 

  const fetchMyListings = async () => {
  if (!user?.id) return; 

  try {
    setLoading(true);
    console.log("FETCHING FOR ID:", user.id);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("user_id", user.id) 
      .order("created_at", { ascending: false });

    if (error) throw error;
    setMyItems(data || []);
  } catch (err) {
    console.error("Error fetching listings:", err.message);
  } finally {
    setLoading(false);
  }
};

  const deleteItem = async (id) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        const { error } = await supabase
          .from("products")
          .delete()
          .eq("id", id);

        if (error) throw error;
        setMyItems(prev => prev.filter(item => item.id !== id));
      } catch (err) {
        alert("Could not delete item: " + err.message);
      }
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
        alert("Error logging out: " + error.message);
    } else {
        localStorage.clear(); 
        navigate('/');
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        {view === "main" && (
          <>
          <div className="arcade-card">
    <div className="arcade-info">
      <h3>Student Arcade 🕹️</h3>
      <p>Take a break! Play a quick game.</p>
    </div>
    
    <Link to="/games" className="profile-game-trigger">
       <IoGameControllerOutline className="tilting-icon" />
       <span>Play Now</span>
    </Link>
  </div>

            <FaUserCircle className="profile-avatar" />
            <h1>Welcome, {userName}!</h1>
            <p className="profile-email">{user?.email}</p>
            <div className="profile-actions">
              <button className="action-item" onClick={() => navigate('/wishlist')}>
                <FaHeart /> My Wishlist
              </button>
              <button className="action-item" onClick={() => setView("listings")}>
                <FaBoxOpen /> My Listings
              </button>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Log Out
            </button>
          </>
        )}

        {view === "listings" && (
          <div className="listings-view">
            <div className="view-header">
              <button className="back-icon-btn" onClick={() => setView("main")}>
                <FaArrowLeft />
              </button>
              <h3>My Listings ({myItems.length})</h3>
            </div>
            <div className="my-listings-list">
              {loading ? (
                <p>Fetching your items...</p>
              ) : myItems.length > 0 ? (
                myItems.map(item => (
                  <div key={item.id} className="manage-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>₦{Number(item.price).toLocaleString()}</p>
                    </div>
                    <button className="delete-btn" onClick={() => deleteItem(item.id)}>
                      <FaTrash />
                    </button>
                  </div>
                ))
              ) : (
                <div className="empty-listings-state">
                  <p>You haven't posted anything yet.</p>
                  <button className="sell-now-btn" onClick={() => navigate('/sell')}>
                    <FaPlus /> Sell Now
                  </button>
                </div>
              )}
            </div>
            {myItems.length > 0 && !loading && (
               <button className="add-more-btn" onClick={() => navigate('/sell')}>
                 <FaPlus /> Post Another Item
               </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}