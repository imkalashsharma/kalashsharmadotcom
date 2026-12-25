import { Image } from "antd";

// import types
import type { ProjectType } from "@/data/projects";
import { GitHub, Globe } from "react-feather";

export const ProjectCard = ({ data }: { data: ProjectType }) => {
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
