"use client";
import { motion } from "framer-motion";

export const SoftDotNetworkv2 = () => (
  <div className="absolute inset-0 grid grid-cols-16 grid-rows-8 gap-2 p-2">
    {[...Array(128)].map((_, i) => {
      const row = Math.floor(i / 16); // Get the row number (0–7)

      return (
        <motion.div
          key={i}
          className="w-2 h-2 bg-white/30 rounded-full"
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.2, 1] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: row * 0.2, // Delay based on row index
          }}
        />
      );
    })}
  </div>
);
//"use client";
// //usage eg:
// import React from "react";
// import {  SoftDotNetworkv2 } from "./component/bg";

// export default function HomePage() {
//   return (
//     <div className="h-screen relative overflow-hidden">
//       {/* Background Animation */}
//       <SoftDotNetworkv2/>

//       {/* Foreground Content */}
//       <div className="absolute inset-0 z-10 flex items-center justify-center">
//         {/* Your components go here */}
//         <div className="text-center">
//           <p className="text-4xl font-bold text-white">Your Components Go Here</p>
//           <p className="text-lg text-gray-300 mt-2">
//             Replace this with any UI elements, cards, forms, etc.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

//TODO: Have two animations on Phone Different and on Mobile different
