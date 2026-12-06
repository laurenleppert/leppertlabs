const crypto = require("node:crypto");
const fs = require("node:fs");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("fonts");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy(".nojekyll");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addGlobalData("buildYear", () => new Date().getFullYear());
  // A content hash in the stylesheet URL lets returning visitors pick up new styles.
  eleventyConfig.addGlobalData("cssVersion", () =>
    crypto.createHash("sha256").update(fs.readFileSync("css/site.css")).digest("hex").slice(0, 10)
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
