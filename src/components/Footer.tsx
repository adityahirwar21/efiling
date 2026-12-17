import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter
} from "lucide-react";
import Logo from "../assets/logo.svg";
import { SITE, mailLink, telLink } from "../config/site";

const footerLinks = [
  {
    title: "Services",
    links: [
      { name: "Private Limited Company", to: "/startup/private-limited-company" },
      { name: "FSSAI Registration", to: "/registrations/fssai-basic" },
      { name: "GST Registration", to: "/gst/gst-registration" },
      { name: "Annual Compliance", to: "/compliance/proprietorship-compliance" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About Us", to: "/about" },
      { name: "Contact", to: "/contact" },
      { name: "Careers", to: "/careers" },
      { name: "Blog", to: "/blog" }
    ]
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", to: "/privacy" },
      { name: "Terms of Service", to: "/terms" },
      { name: "Refund Policy", to: "/refund" }
    ]
  }
];

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/efilingcart" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/efilingcart" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/efilingcart" },
  { icon: Twitter, label: "X (Twitter)", href: "https://twitter.com/efilingcart" }
];

export const Footer = () => {
  return (
    <footer className="relative bg-slate-950 text-white pt-20 pb-12">

      <div className="max-w-7xl mx-auto px-6">

        {/* ================= TOP GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-14">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center">
              <img
                src={Logo}
                alt="E-Filing Cart Logo"
                className="h-9 w-auto brightness-0 invert"
              />
            </Link>

            <p className="mt-6 text-sm text-slate-400 leading-relaxed max-w-md">
              E-Filing Cart is a modern legal & compliance platform helping
              startups, SMEs, and enterprises simplify company registration,
              GST filing, tax returns, and ongoing compliance across India.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-400">
              <a href={mailLink()} className="flex items-center gap-3 hover:text-white transition">
                <Mail size={16} className="text-brand-blue" />
                {SITE.email}
              </a>
              <a href={telLink} className="flex items-center gap-3 hover:text-white transition">
                <Phone size={16} className="text-brand-blue" />
                {SITE.phoneDisplay}
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-brand-blue" />
                {SITE.offices.map((o) => o.city).join(" & ")}, Madhya Pradesh
              </div>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="mb-6 text-sm font-bold uppercase tracking-widest">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-400 hover:text-brand-blue transition"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* ================= SOCIAL ================= */}
        {/* Newsletter signup is hidden until Phase 2, when subscribers can be stored. */}
        <div className="mt-20 border-t border-white/10 pt-12">

          {/* Social Left */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wide">
              Follow Us
            </h4>

            <div className="flex gap-4">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-slate-400 hover:bg-brand-blue hover:text-white transition"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} E-Filing Cart. All rights reserved.</p>

          <div className="flex gap-6 text-xs">
            <span>Built for Startups & Businesses</span>
            <span>•</span>
            <span>Secure & Encrypted</span>
            <span>•</span>
            <span>Compliance Focused</span>
          </div>
        </div>

      </div>
    </footer>
  );
};