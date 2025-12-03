import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => {
  return (
    <div className="w-11/12 max-w-maxContent mx-auto mt-20 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white text-2xl">!</div>
      <h1 className="text-3xl font-heading text-blue-500 mb-2">Page not found</h1>
      <p className="text-brown-500 mb-6">The page you are looking for doesn't exist.</p>
      <Link to="/" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded">Go Home</Link>
    </div>
  );
};

export default Error;

