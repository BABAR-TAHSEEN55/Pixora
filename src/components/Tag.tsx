import { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

const Tag = (props: HTMLAttributes<HTMLDivElement>) => {
  const { className, children, ...otherprops } = props;
  return (
    <div
      className={twMerge(
        "inline-flex border border-emerald-500 px-2 py-1 rounded-xl text-center md:text-lg gap-2",
        className,
      )}
      {...otherprops}
    >
      <span className="text-emerald-400">&#10038;</span>
      <span className="text-emerald-500">{children}</span>
    </div>
  );
};

export default Tag;
