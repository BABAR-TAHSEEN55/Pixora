"use client";
import Tag from "@/components/Tag";
import { Crop, Expand, Scissors, Type, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface FeatureTypes {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  gradient?: string;
  delay?: number;
}

const features: FeatureTypes[] = [
  {
    icon: Scissors,
    title: "AI Background Removal",
    description: "Remove backgrounds instantly with AI precision",
    gradient: "from-purple-500 to-pink-500",
    delay: 0.1,
  },

  {
    icon: Expand,
    title: "AI Generative Fill",
    description: "Expand images seamlessly with smart content generation",
    gradient: "from-blue-500 to-cyan-500",
    delay: 0.2,
  },

  {
    icon: Zap,
    title: "AI Upscale and Enhance",
    description: "Boost image quality and resolution in seconds",
    gradient: "from-yellow-500 to-orange-500",
    delay: 0.3,
  },
  {
    icon: Crop,
    title: "Smart Crop & Resize",
    description: "Crop and resize images with intelligent composition",
    gradient: "from-green-500 to-emerald-500",
    delay: 0.4,
  },

  {
    icon: Type,
    title: "Watermark & Text Overlay",
    description: "Add custom watermarks and text with ease",
    gradient: "from-indigo-500 to-purple-500",
    delay: 0.5,
  },
];

interface FeatureCardProps {
  index: number;
  feat: FeatureTypes;
}

const FeatureCard = ({ feat, index }: FeatureCardProps) => {
  const { icon: Icon, title, description, gradient, delay } = feat;
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      whileHover={{
        scale: 1.05,
        y: -10,
        // boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        transition: { duration: 0.3 },
      }}
      className="group cursor-pointer"
    >
      <div className="h-full bg-gray-900/50 backdrop-blur border border-gray-800 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300 hover:bg-gray-800/50 items-center lg:h-[300px]">
        <div
          className={`w-12 h-12 rounded-lg bg-gradient-to-r ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 `}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const Features = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <Tag>Features</Tag>
        </div>
        <div className="text-4xl md:text-6xl lg:text-7xl lg:max-w-4xl lg:mx-auto text-center mt-10 m-2 font-medium text-white">
          <span>Where simplicity meets </span>
          <span className="text-emerald-500">perfection</span>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-16 mb-12 gap-8 text-white ">
          {features.map((feat, idx) => (
            <FeatureCard key={idx} feat={feat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
