import Link from "next/link";

export default function NotFound() {
  return (
    <div className="reading-width">
      <header className="page-intro">
        <h1 className="page-title">Page not found</h1>
        <p><Link className="text-link" href="/">Back to articles</Link></p>
      </header>
    </div>
  );
}
