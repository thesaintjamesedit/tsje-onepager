// import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";


export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("reset.css");
  eleventyConfig.addPassthroughCopy("tsje.css");
  eleventyConfig.addPassthroughCopy("img");
  // eleventyConfig.addPlugin(eleventyImageTransformPlugin);
};
