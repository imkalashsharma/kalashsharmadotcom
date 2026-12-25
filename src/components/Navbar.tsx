import { Button, Image } from "antd";
import { ArrowRight } from "react-feather";
import { NavLink, useNavigate } from "react-router";

type NavbarLinkType = {
  id: number;
  label: string;
  path: string;
};

const navbarLinks: NavbarLinkType[] = [
  {
    id: 0,
    label: "BUILDS",
    path: "/builds",
  },
  {
    id: 1,
    label: "WRITINGS",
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

      <div className="navbar__links flex items-center gap-8">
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
      className="text-sm font-medium cursor-pointer"
      onClick={() => navigate(path)}
    >
      {label}
    </div>
  );
};

const ContactButton = () => {
  return (
    <div className="contactButton bg-purple-600 px-6 py-2 rounded-full text-sm font-medium cursor-pointer">
      CONTACT
    </div>
  );
};
