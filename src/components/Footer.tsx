import { GitHub, Linkedin, Mail } from "react-feather";

// import data
import { socials } from "@/data/socials";

export const Footer = () => {
  const year: number = new Date().getFullYear();

  return (
    <div className="footer py-10 bg-neutral-900 text-neutral-100 flex flex-col items-center font-light justify-center">
      <div className="footer__email text-sm">kalash.strt@gmail.com</div>

      <div className="footer__socials flex gap-5 my-8">
        <a
          href={socials.linkedin}
          target="_blank"
          className="footer__socials__linkedin"
          rel="noopener noreferrer"
        >
          <Linkedin className="h-5 w-5" />
        </a>

        <a
          href={socials.github}
          target="_blank"
          className="footer__socials__github"
          rel="noopener noreferrer"
        >
          <GitHub className="h-5 w-5" />
        </a>

        <a
          href={socials.mail}
          target="_blank"
          className="footer__socials__mail"
          rel="noopener noreferrer"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>

      <div className="footer__copyright text-sm">
        {`Copyright © Kalash Sharma ${year}. All rights reserved.`}
      </div>
    </div>
  );
};
