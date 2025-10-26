import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="font-headline text-lg font-semibold">Stanza React</h3>
            <p className="mt-2 text-sm text-muted-foreground">Your second home.</p>
          </div>
          <div>
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="mt-2 space-y-1">
              <li><Link href="/list" className="text-sm hover:underline">Residences</Link></li>
              <li><Link href="/how-it-works" className="text-sm hover:underline">How it Works</Link></li>
              <li><Link href="/wishlist" className="text-sm hover:underline">Wishlist</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Company</h4>
            <ul className="mt-2 space-y-1">
              <li><a href="#" className="text-sm hover:underline">About Us</a></li>
              <li><a href="#" className="text-sm hover:underline">Contact Us</a></li>
              <li><a href="#" className="text-sm hover:underline">FAQs</a></li>
              <li><a href="#" className="text-sm hover:underline">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Follow Us</h4>
            <div className="mt-2 flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-foreground"><Facebook size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground"><Twitter size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground"><Instagram size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Stanza React. A clone of Stanza Living. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
