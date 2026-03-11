const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <h1 className="font-serif text-6xl mb-4">404</h1>
        <p className="font-sans text-muted-foreground">Page not found</p>
        <a href="/" className="inline-block mt-8 font-sans text-xs tracking-[0.2em] uppercase text-accent hover:text-foreground transition-colors">
          Go Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
