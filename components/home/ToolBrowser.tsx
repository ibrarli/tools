"use client";

import { useState } from "react";
import Filters from "@/components/home/Filters";
import ToolCard from "@/components/home/ToolCard";
import { categories, tools } from "@/lib/tools";

const inCategory = (category: string) => tools.filter((tool) => category === "All" || tool.category === category);
const categoryCounts = categories.map((name) => ({ name, count: inCategory(name).length }));

export default function ToolBrowser() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section id="tools" aria-labelledby="tools-heading" className="flex flex-col gap-6 px-4 pb-24 md:px-6">
      <h2 id="tools-heading" className="text-3xl font-bold tracking-tight md:text-4xl">
        All tools
      </h2>
      <Filters categories={categoryCounts} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {inCategory(activeCategory).map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
}
