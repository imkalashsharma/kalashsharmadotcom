import { SectionDivider } from "@/components/SectionDivider";
import { Image } from "antd";
import { useNavigate } from "react-router";
import { ArrowRight } from "react-feather";

// import data
import { socials } from "@/data/socials";
import { products } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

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
      <div className="heroSection__avatar__mobile md:hidden mb-2">
        <Image
          preview={false}
          width={150}
          height={150}
          src={avatarImg}
          alt="avatar"
        />
      </div>

      <div className="heroSection__avatar hidden md:block mb-2">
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

      <div className="heroSection__header font-bold text-3xl md:text-5xl text-center mb-2 text-emerald-800">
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
          rel="noopener noreferrer"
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
      {products.length === 0 ? null : (
        <>
          <div className="projectsSection__header text-center mb-10">
            <div className="projectsSection__header__heading text-3xl md:text-4xl font-bold mb-2">
              Projects
            </div>

            <div className="projectsSection__header__subheading text-md md:text-lg font-light">
              Somethings I've built, some ideas I've explored, and a little
              engineering behind each
            </div>
          </div>

          <div className="projectsSection mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-2">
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
        </>
      )}
    </div>
  );
};
