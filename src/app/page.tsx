"use client";

import { useState } from "react";
import { Navbar } from "@/components/fredo/navbar";
import { Hero } from "@/components/fredo/hero";
import { MenuSection } from "@/components/fredo/menu";
import { GallerySection } from "@/components/fredo/gallery";
import { LocationSection } from "@/components/fredo/location";
import { Footer } from "@/components/fredo/footer";
import { ReservationDialog } from "@/components/fredo/reservation-dialog";

export default function Home() {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <>
      <Navbar onReserveClick={() => setReserveOpen(true)} />
      <main className="flex-1">
        <Hero onReserveClick={() => setReserveOpen(true)} />
        <MenuSection />
        <GallerySection />
        <LocationSection />
      </main>
      <Footer onReserveClick={() => setReserveOpen(true)} />
      <ReservationDialog open={reserveOpen} onOpenChange={setReserveOpen} />
    </>
  );
}
