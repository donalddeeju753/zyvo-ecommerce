import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import Logo from "../Logo/Logo";
import "./Footer.css";

const linkGroups = [
  {
    title: "Shop",
    links: ["Electronics", "Fashion", "Gaming", "Smart Home", "Sports"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Press", "Sustainability", "Blog"],
  },
  {
    title: "Support",
    links: ["Help Center", "Track Order", "Returns", "Shipping Info", "FAQs"],
  },
];

const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaXTwitter, label: "X" },
  { icon: FaYoutube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
        <Logo size="md" showWordmark={true} dark={true} />
          <p className="footer__tagline">
            Premium products, future-forward shopping. ZYVO brings the
            best of electronics, fashion, and lifestyle to your door.
          </p>
          <div className="footer__contact">
            <span><HiOutlineMapPin /> 24 Marina Bay, Thrissur, Kerala, IN</span>
            <span><HiOutlinePhone /> +91 98765 43210</span>
            <span><HiOutlineEnvelope /> hello@zyvo.com</span>
          </div>
          <div className="footer__socials">
            {socials.map((s) => (
              <a key={s.label} href="#home" className="footer__social-btn" aria-label={s.label}>
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {linkGroups.map((group) => (
          <div className="footer__group" key={group.title}>
            <h4>{group.title}</h4>
            <ul>
              {group.links.map((l) => (
                <li key={l}>
                  <a href="#home">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} ZYVO. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#home">Privacy Policy</a>
          <a href="#home">Terms of Service</a>
          <a href="#home">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
