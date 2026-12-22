import Link from "next/link";
export default function NotFound() {
  return (
    <div className="not-found container">
      <p className="eyebrow">A little off the beaten path</p>
      <h1>Page Not Found</h1>
      <p>Let’s get you back to your next adventure.</p>
      <Link href="/" className="button">
        Back to Home
      </Link>
    </div>
  );
}
