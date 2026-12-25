import { useState } from "react";
import { Command } from "react-feather";

// import data
import { engBuilds, products } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Image } from "antd";

export const Builds = () => {
  const [selected, setSelected] = useState<string>("products");

  return (
    <div className="builds">
      <div className="builds__menu flex items-center gap-5 justify-center mb-8">
        <button
          onClick={() => setSelected("products")}
          className={`builds__menu__products cursor-pointer text-sm md:text-md ${selected === "products" ? "bg-neutral-900 text-neutral-100 font-light px-5 py-2 rounded-full transition-all ease-in-out duration-300" : ""}`}
        >
          {`Products (${products.length})`}
        </button>

        <button
          onClick={() => setSelected("engBuilds")}
          className={`builds__menu__engBuilds cursor-pointer text-sm md:text-md ${selected === "engBuilds" ? "bg-neutral-900 text-neutral-100 font-light px-5 py-2 rounded-full transition-all ease-in-out duration-300" : ""}`}
        >
          {`Engineering Builds (${engBuilds.length})`}
        </button>
      </div>

      <div className="builds__view">
        {selected === "products" ? <ProductsView /> : <EngBuildsView />}
      </div>
    </div>
  );
};

const ProductsView = () => {
  return (
    <div className="productsView">
      <div className="productsView flex items-center gap-2 md:gap-5 mb-10">
        <Command className="h-6 w-6 md:h-8 md:w-8 text-neutral-800" />

        <span className="text-xl md:text-3xl font-bold text-neutral-800">
          Products
        </span>
      </div>

      {products.length === 0 ? (
        <div className="productsView__noView font-light text-md md:text-lg">
          Some bigger ideas are still taking shape. Check back soon.
        </div>
      ) : (
        <div className="productsView__view mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-2">
          {products.map((product) => (
            <ProjectCard key={product.id} data={product} />
          ))}
        </div>
      )}
    </div>
  );
};

const EngBuildsView = () => {
  return (
    <div className="engBuildsView">
      <div className="engBuildsView flex items-center gap-2 md:gap-5 mb-10">
        <Image
          height={100}
          width={100}
          preview={false}
          src="/engBuilds.png"
          alt="eng build icon"
        />

        <span className="text-xl md:text-3xl font-bold text-neutral-800">
          Engineering Builds
        </span>
      </div>

      {engBuilds.length === 0 ? (
        <div className="engBuilds__noView font-light text-md md:text-lg">
          A few experiments are brewing. More builds coming soon.
        </div>
      ) : (
        <div className="engBuildsView__view mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-2">
          {engBuilds.map((build) => (
            <ProjectCard key={build.id} data={build} />
          ))}
        </div>
      )}
    </div>
  );
};
