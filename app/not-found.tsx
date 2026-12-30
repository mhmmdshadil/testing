import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap pt-24">
      <h1 className="page-title">This page isn&apos;t here.</h1>
      <p className="mt-5 text-lg text-muted">The address may be mistyped, or the page has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Go to the homepage</Link>
    </div>
  );
}
