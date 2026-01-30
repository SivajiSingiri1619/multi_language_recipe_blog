import imageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "@/lib/sanityClient";

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function getImageUrl(source: any) {
  if (!builder || !source) return undefined;
  return builder.image(source).width(1200).auto("format").url();
}
