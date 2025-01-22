import Link from "next/link";

export default function ContactUs() {
  return (
    <div className="page">
      <h1>Contact Us</h1>
      <div className="content">
        <p>Reach out to us via email for any inquiries or collaborations.</p>
        <Link href="mailto:huzaifa@gmail.com" className="button">Email Us</Link>
        <Link href="/" className="back-link">Go Back Home</Link>
      </div>
    </div>
  );
}
