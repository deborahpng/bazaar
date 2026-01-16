import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react"; 
import { supabase } from "./supabaseClient"; 
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Buy from "./Pages/Buy";
import Sell from "./Pages/Sell";
import Account from "./Pages/Account";
import Contact from "./Pages/Contact";
import ProductDetails from "./Pages/ProductDetails";
import Wishlist from "./Pages/Wishlist";
import Profile from "./Pages/Profile";
import { WishlistProvider } from "./Pages/context/WishlistContext";
import Auth from "./Pages/Auth";
import Privacy from "./Pages/Privacy";
import Terms from "./Pages/Terms";
import ScrollToTop from "./components/ScrollToTop";
import Games from "./Pages/Games";
import ResetPassword from "./Pages/ResetPassword";
function App() {
  const [products, setProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null); 

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    const fetchAllData = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) {
        setProducts(data);

        const trending = [...data]
          .sort((a, b) => (b.views || 0) - (a.views || 0))
          .slice(0, 4);
        setTrendingProducts(trending);
  
      }
    };
    
    fetchAllData();

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <h2>UniBazaar</h2>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ScrollToTop/>
      <WishlistProvider>
        <Navbar user={user} />
        <Routes>
          <Route 
            path="/" 
            element={<Home products={products} trendingProducts={trendingProducts} user={user} />} 
          />
          <Route path="/buy" element={<Buy products={products} />} />
          <Route path="/product/:id" element={<ProductDetails products={products} />} />
          <Route path="/sell" element={<Sell onAddProduct={(p) => setProducts([p, ...products])} />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile user={user} />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/games" element={<Games />} />
          <Route path="reset-password" element={<ResetPassword/>} />
        </Routes>
      </WishlistProvider>
    </BrowserRouter>
  );
}

export default App;