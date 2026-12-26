import { useState } from "react";
import { Cpu, Edit2, Feather } from "react-feather";

// import data
import {
  blogs,
  caseStudies,
  engDissections,
  type WritingType,
} from "@/data/writings";
import { Tag } from "antd";

export const Writings = () => {
  const [selected, setSelected] = useState<string>("blogs");

  return (
    <div className="writings">
      <div className="writings__menu flex items-center gap-5 justify-center mb-8">
        <button
          onClick={() => setSelected("blogs")}
          className={`writings__menu__blogs cursor-pointer text-sm md:text-md ${selected === "blogs" ? "bg-neutral-900 text-neutral-100 font-light px-5 py-2 rounded-full transition-all ease-in-out duration-300" : ""}`}
        >
          {`Blogs (${blogs.length})`}
        </button>

        <button
          onClick={() => setSelected("caseStudies")}
          className={`writings__menu__caseStudies cursor-pointer text-sm md:text-md ${selected === "caseStudies" ? "bg-neutral-900 text-neutral-100 font-light px-5 py-2 rounded-full transition-all ease-in-out duration-300" : ""}`}
        >
          {`Case Studies (${caseStudies.length})`}
        </button>

        <button
          onClick={() => setSelected("engDissections")}
          className={`writings__menu__engDissections cursor-pointer text-sm md:text-md ${selected === "engDissections" ? "bg-neutral-900 text-neutral-100 font-light px-5 py-2 rounded-full transition-all ease-in-out duration-300" : ""}`}
        >
          {`Engineering Dissections (${engDissections.length})`}
        </button>
      </div>

      <div className="writings__view">
        {selected === "blogs" ? (
          <BlogsView />
        ) : selected === "caseStudies" ? (
          <CaseStudiesView />
        ) : (
          <EngDissectionsView />
        )}
      </div>
    </div>
  );
};

const BlogsView = () => {
  return (
    <div className="blogsView">
      <div className="blogsView__header flex items-center gap-2 md:gap-5 mb-10">
        <Edit2 className="h-6 w-6 md:h-8 md:w-8 text-neutral-800" />

        <span className="text-xl md:text-3xl font-bold text-neutral-800">
          Blogs
        </span>
      </div>

      {blogs.length === 0 ? (
        <div className="blogsView__noView font-light text-md md:text-lg">
          Some thoughts are still finding their way onto the page. Stay tuned.
        </div>
      ) : (
        <div className="blogsView__view">
          {blogs.map((blog) => (
            <Writing key={blog.id} data={blog} />
          ))}
        </div>
      )}
    </div>
  );
};

const CaseStudiesView = () => {
  return (
    <div className="caseStudiesView">
      <div className="caseStudiesView__header flex items-center gap-2 md:gap-5 mb-10">
        <Feather className="h-6 w-6 md:h-8 md:w-8 text-neutral-800" />

        <span className="text-xl md:text-3xl font-bold text-neutral-800">
          Case Studies
        </span>
      </div>

      {caseStudies.length === 0 ? (
        <div className="caseStudiesView__noView font-light text-md md:text-lg">
          New stories, challenges, and lessons are taking shape. Coming soon.
        </div>
      ) : (
        <div className="caseStudiesView__view">
          {caseStudies.map((caseStudy) => (
            <Writing key={caseStudy.id} data={caseStudy} />
          ))}
        </div>
      )}
    </div>
  );
};

const EngDissectionsView = () => {
  return (
    <div className="engDissectionsView">
      <div className="engDissectionsView__header flex items-center gap-2 md:gap-5 mb-10">
        <Cpu className="h-6 w-6 md:h-8 md:w-8 text-neutral-800" />

        <span className="text-xl md:text-3xl font-bold text-neutral-800">
          Engineering Dissections
        </span>
      </div>

      {engDissections.length === 0 ? (
        <div className="engDissections__noView font-light text-md md:text-lg">
          A few systems are waiting to be taken apart. More deep dives coming
          soon.
        </div>
      ) : (
        <div className="engDissectionsView__view">
          {engDissections.map((eng) => (
            <Writing key={eng.id} data={eng} />
          ))}
        </div>
      )}
    </div>
  );
};

const Writing = ({ data }: { data: WritingType }) => {
  return (
    <div className="writings mb-8">
      <div className="writings__label flex items-center justify-between mb-1">
        <a
          href={data.link}
          target="_blank"
          className="writings__label__header text-lg md:text-xl font-semibold text-neutral-800 hover:text-neutral-900 cursor-pointer hover:underline mb-2"
        >
          {data.label}
        </a>

        <div className="writings__label__postedOn text-xs md:text-sm text-neutral-700">
          {data.postedOn}
        </div>
      </div>

      <div className="writings__tech flex gap-3 items-center mb-4">
        {data.tech.map((tech) => (
          <Tag key={tech} className="text-xs md:text-sm">
            {tech}
          </Tag>
        ))}
      </div>

      <div className="writings__description text-sm md:text-md text-neutral-700 font-light">
        {data.description}
      </div>
    </div>
  );
};
