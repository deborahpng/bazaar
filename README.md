                                                       README.md
UniBazaar | Campus Marketplace UniBazaar is your campus’s own marketplace, built just for university students. Think of it as a safe, local space where you can buy and sell things like textbooks, electronics, or even that jacket you never wear—right within your campus community. There’s even an Arcade Hub inside to keep things fun and bring people back. 
                                                 So, what’s inside? 
1. Smart Marketplace - Dynamic Product Grid: Products pop in live from Supabase, so you’ll always see what’s actually available. - Category Filtering: Browse by category—Electronics, Shoes, Clothing, you name it. No endless scrolling. - Smart Search: Search and filter at the same time. Find what you want fast. - Price Filtering: Use a slider to set your budget and only see stuff you can actually afford. 2. Arcade Hub - Snake Game: Classic retro Snake, rebuilt with React for some quick fun. - Memory Match: Flip cards, test your memory, take a break from shopping. - Engagement-Driven: These games help keep people around and make the platform less, well, boring. 
3. Security & Authentication - Verified Access: Sign up and log in securely through Supabase. - Password Recovery: Forgot your password? Just reset it by email—simple. - Protected Selling: Only logged-in users can list products. No random spam. 
4. Responsive Design - Mobile-First UI: Works just as well on your phone as your laptop. - Uniform Layouts: Product cards stay neat, no matter how weird the images are. - Modern CSS: Built with Flexbox and CSS Grid, so everything looks sharp and up-to-date. 
                                                      Tech Stack
- Frontend: React.js (with Hooks and Router)
 - Backend/Database: Supabase (PostgreSQL) 
- Authentication: Supabase Auth 
- Styling: CSS3 (custom media queries, keyframe animations)
 - Icons: React Icons 
                                      Getting Started Want to run UniBazaar on your laptop?
 Here’s what you do: 
1. Clone the Repo git clone https://github.com/deborahpng/bazaar.git    cd unibazaar 
2. Install Dependencies npm install
 3. Set Up Your Env File Make a .env file at the root. Add your Supabase details: REACT_APP_SUPABASE_URL=https://mogbjwouobatjpcoswqa.supabase.co REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1vZ2Jqd291b2JhdGpwY29zd3FhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5MjI4NjAsImV4cCI6MjA4MTQ5ODg2MH0.0LH5uvISjx1UtAPXiJnhhCo1WNB2cHqwTBoxRF6ngAY
 4. Launch the App npm start The site should pop up at http://localhost:3000.


                                                      Project Structure
 src/ 
- assets/ (Images and global files) 
- components/ (Reusable stuff: ProductCard, Navbar, etc.) 
- pages/ (Home, Buy, Sell, Arcade)
 - styles/ (CSS for each component) 
- supabaseClient.js (Supabase setup) 
- App.js (Main routes and app logic)
                                                       What’s Next?
- Real-time Chat: Message sellers or buyers directly. 
- Push Notifications: Get alerts for price drops or new listings.
 - Payment Integration: Pay securely using Paystack or Flutterwave.
 - Reviews & Ratings: Make it easy to trust who you’re dealing with. 

Contact Name: Nwani Deborah Email: debbienwani.55@gmail.com GitHub: https://github.com/deborahpng
