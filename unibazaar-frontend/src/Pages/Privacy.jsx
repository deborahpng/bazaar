import React from 'react';

const Privacy = () => {
  return (
    <div style={{ padding: '100px 20px', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
      <h1>Privacy Policy</h1>
      <p>Last updated: December 2025</p>
      
      <h3>1. Information We Collect</h3>
      <p>We collect your campus email address and name to ensure a safe trading environment for students. We do not sell your data to third parties.</p>
      
      <h3>2. How We Use Your Data</h3>
      <p>Your email is used to verify your student status and to allow buyers/sellers to contact you regarding listings.</p>
      
      <h3>3. Cookies</h3>
      <p>UniBazaar uses basic cookies to keep you logged into your account. By using the site, you agree to this.</p>
      
      <h3>4. Security</h3>
      <p>We use Supabase for secure authentication. Your passwords are encrypted and never stored in plain text.</p>
    </div>
  );
};

export default Privacy;