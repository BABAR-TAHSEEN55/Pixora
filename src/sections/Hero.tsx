import { Button } from "@/components/ui/button";
import cog from "@/assets/cog.png";
import house from "@/assets/house.jpg";
import Image from "next/image";
import { SoftDotNetworkv2 } from "@/components/bg";

const Hero = () => {
  // bg-[radial-gradient(ellipse_200%_100%_at_bottom_left,#fffff,#00000_66%)]
  return (
    <section className="pt-8 pb-20 m-2 lg:p-6">
      {/*<SoftDotNetworkv2 />*/}

      <div className="container text-white mx-auto">
        <div className="md:flex md:items-center md:gap-8">
          <div className="md:w-1/2 md:flex-1">
            <p className="text-xs md:text-sm tracking-tighter border border-green-400/30 rounded-xl inline-flex p-2 mb-4">
              Get 10% Off on the purchase of any plan
            </p>
            <h1 className="text-5xl font-bold tracking-tighter py-5 bg-gradient-to-b from-green-400 to-pink-500 text-transparent bg-clip-text md:text-6xl max-w-2xl lg:text-7xl ">
              Change your Photos with ease
            </h1>
            <p className="text-xl font-mono tracking-tighter mt-6 md:text-xl max-w-2xl md:mb-8 md:tracking-wider">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint
              voluptatem quos praesentium tenetur, unde fuga. Lorem ipsum dolor
              sit amet consectetur adipisicing elit. Facere, deleniti. Inventore
              cupiditate. Sint?
            </p>
            <div className="flex gap-2 md:gap-8">
              <Button className="mt-8 text-lg bg-green-600 " size={"lg"}>
                Get Started
              </Button>
              <Button className="mt-8 text-lg bg-emerald-500" size={"lg"}>
                Learn More
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 md:flex-1 flex justify-center items-center mt-8 md:mt-0">
            <Image
              src={house}
              alt="Hero Image"
              className="max-w-full h-auto object-contain md:max-h-[500px] rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
