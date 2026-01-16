import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient"; 
import imageCompression from 'browser-image-compression'; 
import "./Sell.css";

const Sell = ({ onAddProduct }) => { 
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ 
    name: "", 
    price: "", 
    category: "", 
    description: "", 
    whatsapp: "" 
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files[0]) setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) return alert("Please upload an image!");

    setLoading(true);
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (userError || !user) {
        setLoading(false);
        return alert("Please log in to post a product!");
      }

      const options = { maxSizeMB: 0.1, maxWidthOrHeight: 600, useWebWorker: true };
      const compressedFile = await imageCompression(imageFile, options);

      const reader = new FileReader();
      reader.readAsDataURL(compressedFile);
      reader.onloadend = async () => {
        const base64data = reader.result;

        const { data, error } = await supabase
          .from('products')
          .insert([
            { 
              name: formData.name, 
              price: Number(formData.price), 
              category: formData.category, 
              description: formData.description,
              whatsapp: formData.whatsapp,
              image: base64data,
              user_id: user.id, 
              seller_name: user.user_metadata?.display_name || user.email.split('@')[0],
              views: 0 
            }
          ])
          .select(); 

        if (error) {
          alert("Error: " + error.message);
        } else {
          if (onAddProduct && data) {
            onAddProduct(data[0]);
          }
          alert("Success! Product is now on UniBazaar.");
          navigate("/buy");
        }
        setLoading(false);
      };
    } catch (error) {
      console.error(error);
      alert("Failed to process request.");
      setLoading(false);
    }
  };

  return (
    <div className="sell-container">
      <h2>Sell an Item</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Product Name" required onChange={(e) => setFormData({...formData, name: e.target.value})} />
        <input type="number" placeholder="Price (₦)" required onChange={(e) => setFormData({...formData, price: e.target.value})} />
        
        <textarea 
          placeholder="Product Description (Condition, size, etc.)" 
          required 
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        />

        <input 
          type="text" 
          placeholder="WhatsApp Number (e.g., 234...)" 
          required 
          onChange={(e) => setFormData({...formData, whatsapp: e.target.value})} 
        />

        <select required onChange={(e) => setFormData({...formData, category: e.target.value})}>
          <option value="">Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Beauty&Skincare">Beauty&Skincare</option>
          <option value="Jewellery">Jewellery</option>
          <option value="Bags&Wallets">Bags&Wallets</option>
          <option value="Shoes">Shoes</option>
          <option value="Others">Others</option>
        </select>
        
        <input type="file" accept="image/*" required onChange={handleFileChange} />
        <button type="submit" disabled={loading}>{loading ? "Posting..." : "Post Now"}</button>
      </form>
    </div>
  );
};

export default Sell;