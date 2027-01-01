"use client";
import React from 'react';
import Link from 'next/link';
import Logo from '@/share-component/logo/logo';
import {
  Facebook, Instagram, ChevronRight,
  PhoneInTalkOutlined, EmailOutlined, LocationOnOutlined, WhatsApp
} from '@mui/icons-material';
import {
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_URL,
} from '@/share-component/whatsapp_button/whatsapp_button';

const quickLinks = [
  { name: "Home", url: "/" },
  { name: "About", url: "/about/" },
  { name: "Reviews", url: "/reviews/" },
  { name: "Contact", url: "/contact/" },
  // Blog disabled for now – rename app/_blog to app/blog and uncomment to re-enable
  // { name: "Blogs", url: "/blog/" },
];

const policies = [
  { name: "Privacy Policy", url: "/privacy-policy/" },
  { name: "Terms Conditions", url: "/terms-and-conditions/" },
  { name: "Refund Policy", url: "/refund-policy/" },
];

const contacts: { icon: React.ReactNode; text: string; href?: string; external?: boolean }[] = [
  { icon: <PhoneInTalkOutlined fontSize="small" />, text: CONTACT_PHONE_DISPLAY, href: `tel:${CONTACT_PHONE}` },
  { icon: <WhatsApp fontSize="small" />, text: `WhatsApp: ${CONTACT_PHONE_DISPLAY}`, href: WHATSAPP_URL, external: true },
  { icon: <EmailOutlined fontSize="small" />, text: "info@onlinecoursehelper.com", href: "mailto:info@onlinecoursehelper.com" },
  { icon: <LocationOnOutlined fontSize="small" />, text: "55 Main Street, 2nd Block, New York" },
];

const socials = [
  { href: "https://www.facebook.com/onlinecoursehelper", icon: <Facebook sx={{ fontSize: 16 }} />, label: "Facebook" },
  { href: "https://www.instagram.com/onlinecoursehelper/", icon: <Instagram sx={{ fontSize: 16 }} />, label: "Instagram" },
];

const linkCls = "flex items-center gap-1 text-white hover:text-[#8FE3BE] transition-colors text-[13px]";
const titleCls = "text-white text-[17px] font-semibold mb-5";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-white">
      <div className="bg-[image:var(--brand-gradient)] py-14">
        <div className="mx-auto px-6 lg:px-8 max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-10">
          <div>
            <Link href="/" prefetch={false} className="inline-block mb-4" aria-label="Online Course Helper - Home">
              <Logo theme="light" />
            </Link>
            <p className="text-white text-[13px] leading-relaxed mb-5">
              Online Course Helper supports the learning process that online education should offer. Services are to be used for study help and tutoring purposes only.
            </p>
            <div className="flex gap-2.5">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-8 h-8 flex items-center justify-center rounded-full border border-white text-white hover:bg-[#DDF7EA] hover:border-[#DDF7EA] hover:text-[#0B5D43] transition-colors">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className={titleCls}>Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.url}><Link href={l.url} className={linkCls}><ChevronRight sx={{ fontSize: 16 }} /> {l.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={titleCls}>Policies</h4>
            <ul className="space-y-3">
              {policies.map((l) => (
                <li key={l.url}><Link href={l.url} className={linkCls}><ChevronRight sx={{ fontSize: 16 }} /> {l.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={titleCls}>Get In Touch!</h4>
            <ul className="space-y-4">
              {contacts.map((c) => {
                const inner = (
                  <>
                    <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-white">{c.icon}</span>
                    <span>{c.text}</span>
                  </>
                );
                return (
                  <li key={c.text}>
                    {c.href
                      ? <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-3 text-[13px] text-white hover:text-[#8FE3BE] transition-colors">{inner}</a>
                      : <div className="flex items-center gap-3 text-[13px] text-white">{inner}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#062F24] py-5">
        <p className="text-center text-white text-[13px] px-6">
          Copyright © {currentYear} Online Course Helper | All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
