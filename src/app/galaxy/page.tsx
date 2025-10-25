"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

import { StarField, ShootingStars } from "@/components/Stars/ShootingStars";
import { TrueShootingStars } from "@/components/Stars/TrueShootingStars";
import { Rockets } from "@/components/Galaxy/Rockets";
import { SolarSystemTimeline } from "@/components/Galaxy/SolarSystemTimeline";

export default function GalaxyPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      <StarField />
      <ShootingStars />
      <TrueShootingStars />
      <Rockets />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        <SolarSystemTimeline />
      </div>
    </div>
  );
}
