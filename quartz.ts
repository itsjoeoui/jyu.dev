import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { Explorer, RecentNotes } from "./.quartz/plugins"

Explorer({
  // This callback is serialized for the browser; keep it self-contained.
  sortFn: (a, b) => {
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1

    if (!a.isFolder && a.slugSegments?.[0] === "blog" && b.slugSegments?.[0] === "blog") {
      const aDate = Date.parse(String(a.data?.date ?? ""))
      const bDate = Date.parse(String(b.data?.date ?? ""))
      const difference = (Number.isNaN(bDate) ? 0 : bDate) - (Number.isNaN(aDate) ? 0 : aDate)
      if (difference !== 0) return difference
    }

    return (a.displayName ?? "").localeCompare(b.displayName ?? "", undefined, {
      numeric: true,
      sensitivity: "base",
    })
  },
})

RecentNotes({
  filter: (page) => page.slug !== "index" && !page.slug?.endsWith("/index"),
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
