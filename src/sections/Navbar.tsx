import { Menu } from "lucide-react";
import logo from "@/../public/logo.webp";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import Floating from "@/components/Floating";

const Navbar = () => {
  interface NavLink {
    id: number;
    title: string;
    href: string;
  }

  const navLinks: NavLink[] = [
    { id: 1, title: "Home", href: "/" },
    { id: 2, title: "About", href: "/about" },
    { id: 3, title: "Services", href: "/services" },
    { id: 4, title: "Contact", href: "/contact" },
  ];
  return (
    // Change this to 348 when needed for max-w-
    <header className="container mx-auto p-6 lg:max-w-full  m-2 sticky top-0 backdrop-blur z-30 ">
      {/*<Floating />*/}

      <div className="flex justify-between text-white items-center ">
        {/*Logo*/}
        <Image src={logo} alt="logo" className="h-8 w-8" />

        {/*NavLinks*/}
        <div className="hidden md:flex space-x-8 gap-4 md:text-lg md:items-center justify-center tracking-wider font-mono">
          {navLinks.map((item) => (
            <Link
              href={item.href}
              key={item.id}
              className="text-white/70 hover:text-white transition duration-300"
            >
              {item.title}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          <Menu />
        </div>
        <div className="hidden md:block">
          <Button className="flex-1" size={"xl"} variant={"custom"}>
            Try it
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
