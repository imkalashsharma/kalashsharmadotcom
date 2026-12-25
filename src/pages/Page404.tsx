import { Image } from "antd";

export const Page404 = () => {
  const imgUrl: string = "/page404.png";

  return (
    <div className="page404 my-8">
      <div className="page404__img flex items-center justify-center mb-8">
        <Image
          preview={false}
          width={200}
          height={200}
          src={imgUrl}
          alt="404 image"
        />
      </div>

      <div className="page404__header text-center font-bold text-xl md:text-2xl mb-2 text-neutral-900">
        404 — This page didn't make the build.
      </div>
    </div>
  );
};
