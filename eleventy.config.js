import fs from "node:fs";
import path from "node:path";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  // Anything with `draft: true` in its front matter shows up in `npm start`
  // but is left out of the real build that gets deployed.
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
      return false;
    }
  });

  // Every <img> in the built pages is resized and converted automatically,
  // so full-size photos can be dropped straight into a project folder.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "auto"],
    widths: [600, 1200, 2000],
    htmlOptions: {
      imgAttributes: {
        loading: "lazy",
        decoding: "async",
        sizes: "(min-width: 60em) 56em, 100vw",
      },
    },
  });

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/**/*.pdf");
  // Videos and their poster frames are copied as they are, next to the page,
  // except for draft projects in the real build.
  const media = [
    ...fs.globSync("src/work/*/*.mp4"),
    ...fs.globSync("src/work/*/*-poster.jpg"),
  ];
  for (const file of media) {
    const page = path.join(path.dirname(file), "index.md");
    const isDraft =
      fs.existsSync(page) && /^draft:\s*true\s*$/m.test(fs.readFileSync(page, "utf8"));
    if (isDraft && process.env.ELEVENTY_RUN_MODE === "build") continue;
    eleventyConfig.addPassthroughCopy(file);
  }

  // All projects: lowest `order` first, then newest first, then by title.
  eleventyConfig.addCollection("work", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/work/*/index.md").sort((a, b) => {
      const orderA = a.data.order ?? Infinity;
      const orderB = b.data.order ?? Infinity;
      if (orderA !== orderB) return orderA - orderB;
      const yearA = parseInt(a.data.year, 10) || 0;
      const yearB = parseInt(b.data.year, 10) || 0;
      if (yearA !== yearB) return yearB - yearA;
      return String(a.data.title).localeCompare(String(b.data.title));
    }),
  );

  eleventyConfig.addFilter("inCategory", (projects, slug) =>
    projects.filter((project) => (project.data.categories || []).includes(slug)),
  );

  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
