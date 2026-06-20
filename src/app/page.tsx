"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Wand2, Video, Key } from "lucide-react";

import { Variants } from "framer-motion";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const features = [
    {
      icon: <Wand2 className="h-6 w-6 text-primary" />,
      title: "AI Story Generation",
      description: "Turn simple prompts into captivating stories instantly using advanced AI models.",
    },
    {
      icon: <Video className="h-6 w-6 text-primary" />,
      title: "Visual Synthesis",
      description: "Automatically generate complementary visuals and videos for your generated stories.",
    },
    {
      icon: <Key className="h-6 w-6 text-primary" />,
      title: "Secure Access",
      description: "Safely create, store, and access all your generated content in one personalized dashboard.",
    },
  ];

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] w-full">
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-20 lg:py-32">

        {/* Abstract Background Shapes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl -z-10 opacity-30 dark:opacity-20 pointer-events-none">
          <div className="absolute top-[20%] left-[20%] w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-[30%] right-[20%] w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[20%] left-[40%] w-72 h-72 bg-secondary/30 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto z-10"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-center space-x-2 mb-6">
            <span className="px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary flex items-center gap-2 border border-primary/20 backdrop-blur-sm">
              <Sparkles size={16} />
              The Future of Storytelling is Here
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Visual Tales</span> <br className="hidden sm:block" />
            From Simple Ideas
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Storify transforms your text prompts into immersive stories and captivating videos. Let AI bring your imagination to life in seconds.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/story"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Start Creating
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/signup"
              className="w-full sm:w-auto px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium hover:bg-secondary/80 transition-all duration-300"
            >
              Sign Up Free
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-muted/50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How Storify Works</h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Our advanced generative AI pipeline handles everything from narrative construction to vivid imagery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md hover:border-primary/50 transition-all group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-foreground/60 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
