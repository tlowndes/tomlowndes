window.activeBlogTag = "all";

window.setBlogTag = function (tag, btn) {
  window.activeBlogTag = tag;
  document.querySelectorAll(".blog-tag-btn").forEach((b) => {
    b.className =
      "blog-tag-btn rounded-lg border border-black/10 bg-black/[0.02] text-black/65 hover:border-black/25 hover:text-black dark:border-white/10 dark:bg-white/[0.03] dark:text-white/65 dark:hover:border-white/25 dark:hover:text-white px-2.5 py-1 font-mono text-[11px] transition";
  });
  btn.className =
    "blog-tag-btn rounded-lg bg-black text-white dark:bg-white dark:text-black px-2.5 py-1 font-mono text-[11px] font-medium transition";

  window.filterBlogPosts();
};

window.filterBlogPosts = function () {
  const searchInput = document.getElementById("blog-search");
  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const tag = window.activeBlogTag || "all";

  const spotlight = document.getElementById("latest-post-spotlight");
  if (spotlight) {
    spotlight.style.display = query === "" && tag === "all" ? "" : "none";
  }

  document.querySelectorAll(".blog-entry-item").forEach((item) => {
    const title = item.getAttribute("data-title") || "";
    const desc = item.getAttribute("data-desc") || "";
    const tags = (item.getAttribute("data-tags") || "").split(",");

    const matchesSearch =
      query === "" || title.includes(query) || desc.includes(query);
    const matchesTag = tag === "all" || tags.includes(tag);

    item.style.display = matchesSearch && matchesTag ? "" : "none";
  });

  document.querySelectorAll(".blog-year-section").forEach((section) => {
    const visiblePosts = Array.from(
      section.querySelectorAll(".blog-entry-item")
    ).filter((el) => el.style.display !== "none");
    section.style.display = visiblePosts.length > 0 ? "" : "none";
  });
};

document.querySelectorAll(".blog-tag-btn").forEach((btn) => {
  btn.addEventListener("click", () => window.setBlogTag(btn.dataset.tag, btn));
});
document.getElementById("blog-search")?.addEventListener("input", () => window.filterBlogPosts());
