import { SectionDivider } from "@/components/SectionDivider";
import { Image } from "antd";
import { useNavigate } from "react-router";
import { ArrowRight, GitHub, Globe } from "react-feather";

// import data
import { socials } from "@/data/socials";
import { type ProjectType, products } from "@/data/projects";

export const Home = () => {
  return (
    <div className="home p-5">
      <div className="home__hero">
        <HeroSection />
      </div>

      <SectionDivider />

      <div className="home__projects">
        <ProjectsSection />
      </div>
    </div>
  );
};

const HeroSection = () => {
  const avatarImg: string = "/avatar_512.png";

  return (
    <div className="heroSection flex flex-col items-center">
      <div className="heroSection__avatar mb-2">
        <Image
          preview={false}
          width={200}
          height={200}
          src={avatarImg}
          alt="avatar"
        />
      </div>

      <div className="heroSection__intro font-bold text-xl md:text-3xl mb-4 text-neutral-900">
        Hi I'm Kalash
      </div>

      <div className="heroSection__header font-bold text-3xl md:text-5xl text-center mb-2 text-neutral-900">
        I turn ideas into products.
      </div>

      <div className="heroSection__subheader text-md md:text-lg font-light mb-12 text-center">
        Building across software engineering and exploring the possibilities of
        AI.
      </div>

      <div className="heroSection__contact">
        <a
          className="bg-neutral-900 hover:bg-black transition-colors ease-in-out duration-200 text-white px-6 md:px-8 py-3 rounded-full font-light text-xs md:text-sm"
          href={socials.linkedin}
          target="_blank"
        >
          CONNECT WITH ME
        </a>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const navigate = useNavigate();

  const productsMaxCount: number = 3;

  return (
    <div className="projectsSection">
      <div className="projectsSection__header text-center mb-10">
        <div className="projectsSection__header__heading text-3xl md:text-4xl font-bold mb-2">
          Projects
        </div>

        <div className="projectsSection__header__subheading text-md md:text-lg font-light">
          Somethings I've built, some ideas I've explored, and a little
          engineering behind each
        </div>
      </div>

      <div className="projectsSection mb-10 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 md:p-2">
        {products.slice(0, productsMaxCount).map((product) => (
          <ProjectCard key={product.id} data={product} />
        ))}
      </div>

      <div className="projectsSection__seeMore flex items-center justify-center">
        <button
          className="bg-neutral-900 hover:bg-black hover:cursor-pointer transition-colors ease-in-out duration-200 text-white px-6 md:px-8 py-3 rounded-full font-light text-xs md:text-sm flex items-center gap-2"
          onClick={() => navigate("/builds")}
        >
          <span>SEE MORE</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

const ProjectCard = ({ data }: { data: ProjectType }) => {
  return (
    <div className="projectCard mb-5 md:mb-8">
      <div className="projectCard__img">
        <Image className="rounded-sm" preview={false} src={data.img} />
      </div>

      <div className="projectCard__header mb-2">
        <div className="projectCard__header__stack flex items-center justify-between">
          <div className="projectCard__header__stack__label text-md md:text-lg font-bold text-neutral-900">
            {data.label}
          </div>

          <div className="projectCard__header__stack__links flex items-center gap-4">
            <a
              href={data.github}
              target="_blank"
              className="projectCard__header__stack__links__github cursor-pointer"
            >
              <GitHub className="h-4 w-4 text-neutral-800 hover:text-neutral-900 transition-colors ease-in-out duration-200" />
            </a>

            <a
              href={data.live}
              target="_blank"
              className="projectCard__header__stack__links__globe cursor-pointer"
            >
              <Globe className="h-4 w-4 text-neutral-800 hover:text-neutral-900 transition-colors ease-in-out duration-200" />
            </a>
          </div>
        </div>

        <div className="projectCard__header__tech text-sm md:text-md text-neutral-900 font-light">
          {data.tech}
        </div>
      </div>

      <div className="projectCard__description text-xs md:text-sm">
        {data.description}
      </div>
    </div>
  );
};
