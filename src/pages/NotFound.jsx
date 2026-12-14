import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Nurul Ain Farhana';
  }, []);

  return (
    <div className="container not-found">
      <h1>Page not found</h1>
      <p>The page you were looking for doesn’t exist.</p>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  );
}
