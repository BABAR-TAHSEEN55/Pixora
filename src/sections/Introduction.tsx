import Tag from "@/components/Tag";

const text: string = `You are racing to create exceptional work, but traditional design tools slow you down with unnecessary complexity and steep learning curves.`;
const Introduction = () => {
  return (
    <section className="py-16 text-white lg:py-30">
      <div className="container">
        {/*<p>Introduction</p>*/}
        <div className="flex itemitems-center justify-center">
          <Tag className="text-center">Introduction</Tag>
        </div>
        <div className="text-4xl text-center mt-10 m-2 font-medium md:text-6xl lg:text-7xl">
          <span>Your creative process deserves better</span>

          <span className="text-white/15">{text}</span>
          <span className="text-emerald-500">
            That&apos;s why I built Pixel
          </span>
        </div>{" "}
      </div>
    </section>
  );
};

export default Introduction;
