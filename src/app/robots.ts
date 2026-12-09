import type { MetadataRoute } from "next";
// Review build: no public indexing until the owner approves launch.
export default function robots(): MetadataRoute.Robots {
  return {rules:{userAgent:"*",disallow:"/"}};
}
