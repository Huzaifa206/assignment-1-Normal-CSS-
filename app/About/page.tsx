import Link from "next/link";

export default function About() {
  return (
    <div className="page">
      <h1>About Us</h1>
      <div className="content">
        <p>We are a team of dedicated professionals building simple and elegant web experiences.</p>
        <Link href="/" className="back-link">Go Back Home</Link>
      </div>
    </div>
  );
}
