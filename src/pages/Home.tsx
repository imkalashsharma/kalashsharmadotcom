export const Home = () => {
  return (
    <div className="home bg-blue-500 p-5">
      <div className="home__hero">
        <HeroSection />
      </div>

      <div className="home__projects">
        <ProjectsSection />
      </div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <div className="heroSection flex flex-col items-center bg-amber-700">
      <div className="heroSection__avatar">Avatar</div>

      <div className="heroSection__intro">Hi I'm Kalash</div>

      <div className="heroSection__header">
        Building digital, products, brands, and experience.
      </div>

      <div className="heroSection__subheader">
        A frontend developer and visual developer with experience in web design,
        brand identity and product design
      </div>

      <div className="heroSection__contact">
        <button>CONTACT WITH ME</button>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  return <div className="projectsSection bg-rose-700">Projects Section</div>;
};
