// Builds a Google Static Maps API URL at build time.
// Docs: https://developers.google.com/maps/documentation/maps-static/start
// Styling: https://developers.google.com/maps/documentation/maps-static/styling
import { readFileSync } from "node:fs";
import 'dotenv/config';

const styles = JSON.parse(
  readFileSync(new URL("./mapStyles.json", import.meta.url), "utf8")
);

// TODO: swap for the store's street address or "lat,lng" for exact placement.
const location = "1560 Selby Ave St Paul MN";

// JSON style array -> Static Maps `style=` params
// e.g. feature:road.highway|element:all|color:0xffb3b3
function toStyleParam({ featureType, elementType, stylers }) {
  const parts = [];
  if (featureType) parts.push(`feature:${featureType}`);
  if (elementType) parts.push(`element:${elementType}`);
  for (const styler of stylers) {
    for (const [key, value] of Object.entries(styler)) {
      parts.push(`${key}:${String(value).replace(/^#/, "0x")}`);
    }
  }
  return parts.join("|");
}

export default function () {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    console.warn("[staticMap] GOOGLE_MAPS_API_KEY is not set; map image will not load.");
  }

  const params = new URLSearchParams({
    center: location,
    zoom: "15",
    size: "640x360", // max 640x640; scale=2 doubles the actual pixels
    scale: "2",
    maptype: "roadmap",
    markers: `color:0xd46a7e|${location}`,
    key: key ?? "",
  });
  for (const style of styles) params.append("style", toStyleParam(style));

  return {
    src: `https://maps.googleapis.com/maps/api/staticmap?${params}`,
    link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
    alt: `Map showing the location of ${location}`,
  };
}
