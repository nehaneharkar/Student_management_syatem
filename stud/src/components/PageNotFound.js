import React from 'react';
import { Link } from 'react-router-dom';
const PageNotFound = () => {
    return (
    <div className="text-center py-5">
      <h1 className="display-5">404</h1>
      <p className="lead">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Return Home
      </Link>
    </div>
  );
}

export default PageNotFound;
