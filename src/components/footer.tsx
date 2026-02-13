// src/components/footer.tsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
      <p>&copy; {new Date().getFullYear()} Ritik Kumar. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
