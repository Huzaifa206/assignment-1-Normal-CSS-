import Link from "next/link";

export default function Home() {
  return (
    <div className="home">
      <h1>Welcome to Our Website</h1>
      <p>Discover more about us and get in touch using the links below.</p>
      <nav>
        <Link href="/About" className="nav-link">About</Link>
        <Link href="/ContactUs" className="nav-link">Contact</Link>
      </nav>
    </div>
  );
}
