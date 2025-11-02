import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="text-center animate-fade-in-up p-8 rounded-2xl shadow-lg bg-background/80 backdrop-blur-lg border border-border">
        <div className="flex justify-center mb-6">
          <svg className="w-16 h-16 text-primary animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="mb-2 text-6xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">404</h1>
        <p className="mb-6 text-xl text-muted-foreground font-medium">Sorry, the page you are looking for does not exist.</p>
        <a href="/" className="inline-block px-6 py-3 rounded-lg bg-primary text-background font-semibold shadow hover:bg-primary/90 transition-all">
          Go to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
