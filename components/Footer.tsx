import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-oxford text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-2xl font-bold mb-4">Oxford Education Consultancy</h3>
          <p className="text-gray-400">Your Gateway to Global Education</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2 text-gray-400">
            <Link href="/about" className="block hover:text-white">About Us</Link>
            <Link href="/services" className="block hover:text-white">Services</Link>
            <Link href="/success-stories" className="block hover:text-white">Success Stories</Link>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <p className="text-gray-400">Hyderabad, India<br />+91 98765 43210<br />info@oxfordedu.in</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Newsletter</h4>
          <input type="email" placeholder="Your email" className="bg-white/10 border border-white/30 px-4 py-3 w-full rounded-lg text-white placeholder:text-gray-400" />
          <button className="mt-3 w-full bg-white text-oxford font-semibold py-3 rounded-lg hover:bg-gray-100">Subscribe</button>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-16 text-sm">
        © 2026 Oxford Education Consultancy. All Rights Reserved.
      </div>
    </footer>
  );
}