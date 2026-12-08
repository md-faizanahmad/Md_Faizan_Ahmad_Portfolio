"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import projects from "@/public/project.json";

const CTA = () => {
  const ctaRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.98, 1]);

  // Filter out empty or invalid image paths
  const projectImages = projects
    .map((item) => item.image)
    .filter(
      (image): image is string =>
        typeof image === "string" && image.trim().length > 0,
    );

  return (
    <section
      ref={ctaRef}
      className="relative overflow-hidden bg-[color:var(--background)] px-4 py-20 text-[color:var(--foreground)] sm:px-6 lg:px-8"
    >
      {/* Background Carousel */}
      {projectImages.length > 0 && (
        <div className="absolute inset-0 z-25 overflow-hidden opacity-15">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex w-max gap-6"
          >
            {[...projectImages, ...projectImages].map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="relative h-[320px] w-[520px] shrink-0 rounded-2xl bg-black/20 p-2"
              >
                <Image
                  src={image}
                  alt="Project Preview"
                  fill
                  unoptimized
                  className="rounded-2xl object-contain p-3"
                  loading="eager"
                />
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Overlay */}
      <div
        className="
          absolute inset-0 z-10 backdrop-blur-sm
          bg-white/80
          dark:bg-black/60
        "
      />

      {/* Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-40 mx-auto max-w-3xl text-center"
      >
        <h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Let’s build reliable web solutions
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg text-[color:var(--muted-foreground)]">
          I help businesses and teams build responsive, modern web applications
          with React, Next.js, and TypeScript. Focused on clean code,
          performance, and long-term maintainability.
        </p>

        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <Link
            href="mailto:md.faizan.ahmad.web@gmail.com"
            className="
              inline-block rounded-full border border-black
              bg-black px-8 py-3 font-semibold text-white
              shadow-sm transition-all duration-300
              hover:bg-white hover:text-black
              dark:border-white dark:bg-white dark:text-black
              dark:hover:bg-black dark:hover:text-white
            "
          >
            Contact Me
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CTA;
