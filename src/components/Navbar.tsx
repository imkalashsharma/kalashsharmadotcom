import { socials } from "@/data/socials";
import { Image } from "antd";
import { Mail } from "react-feather";
import { NavLink, useNavigate } from "react-router";

type NavbarLinkType = {
  id: number;
  label: string;
  path: string;
};

const navbarLinks: NavbarLinkType[] = [
  {
    id: 0,
    label: "Builds",
    path: "/builds",
  },
  {
    id: 1,
    label: "Writings",
    path: "/writings",
  },
];

export const Navbar = () => {
  const bannerImgUrl: string = "/icon_128.png";

  return (
    <div className="navbar flex justify-between items-center">
      <div className="navbar__banner">
        <NavLink to="/">
          <Image
            height={55}
            width={55}
            src={bannerImgUrl}
            alt="banner image"
            preview={false}
          />
        </NavLink>
      </div>

      <div className="navbar__links flex items-center gap-5 md:gap-8">
        {navbarLinks.map((link) => (
          <NavbarLink key={link.id} label={link.label} path={link.path} />
        ))}

        <div className="navbar__contact">
          <ContactButton />
        </div>
      </div>
    </div>
  );
};

const NavbarLink = ({ label, path }: { label: string; path: string }) => {
  const navigate = useNavigate();

  return (
    <div
      className="text-xs md:text-sm cursor-pointer text-neutral-600 hover:text-neutral-900"
      onClick={() => navigate(path)}
    >
      {label}
    </div>
  );
};

const ContactButton = () => {
  return (
    <a
      href={socials.mail}
      target="_blank"
      rel="noopener noreferrer"
      className="contactButton bg-emerald-600 hover:bg-emerald-800 transition-colors duration-200 ease-in-out text-white px-6 py-2 rounded-full text-xs md:text-sm cursor-pointer flex gap-2 items-center"
    >
      <Mail className="h-4 w-4" />

      <span>Mail Me!</span>
    </a>
  );
};
