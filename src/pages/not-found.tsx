import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center font-mono p-8 border border-white/10 bg-white/[0.02]">
        <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
        <p className="text-xl text-white mb-8">SYSTEM_ROUTE_NOT_FOUND</p>
        <Link 
          href="/" 
          className="inline-block border border-accent text-accent px-6 py-2 hover:bg-accent hover:text-black transition-colors"
        >
          RETURN TO BASE
        </Link>
      </div>
    </div>
  );
}