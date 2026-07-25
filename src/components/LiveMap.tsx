import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { venue } from "../data/content";

type LiveMapProps = {
  className?: string;
  style?: CSSProperties;
  zoom?: number;
};

/**
 * Interactive dark-tiled map of the operation zone.
 *
 * The desktop layout renders this inside DesignCanvas, which CSS-scales its
 * children. Leaflet reads pointer positions straight from getBoundingClientRect
 * without dividing by that scale, so drags would move the map by the wrong
 * amount. We measure our own on-screen scale and counter-scale the Leaflet host
 * so the library always sees a 1:1 container while still occupying the exact
 * footprint the design canvas allotted.
 */
export function LiveMap({ className = "", style, zoom = 16 }: LiveMapProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      const rect = frame.getBoundingClientRect();
      const layout = frame.offsetWidth;
      if (!layout || !rect.width) return;
      setScale(rect.width / layout);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const map = L.map(host, {
      center: [venue.lat, venue.lng],
      zoom,
      zoomControl: true,
      // Don't hijack the page scroll; the wheel only zooms once the user
      // deliberately clicks into the map.
      scrollWheelZoom: false,
attributionControl: true,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 20,
      detectRetina: true,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);

    const pin = L.divIcon({
      className: "venue-pin",
      html: '<span class="venue-pin__pulse"></span><span class="venue-pin__dot"></span>',
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    L.marker([venue.lat, venue.lng], { icon: pin, title: venue.name, alt: venue.name })
      .addTo(map)
      .bindPopup(
        `<strong>${venue.name}</strong><br>${venue.area}<br><a href="${venue.link}" target="_blank" rel="noreferrer">Open in Google Maps</a>`,
      );

    map.on("click", () => map.scrollWheelZoom.enable());
    map.on("mouseout", () => map.scrollWheelZoom.disable());

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [zoom]);

  // The host resizes whenever the design canvas rescales; Leaflet needs telling.
  useEffect(() => {
    mapRef.current?.invalidateSize();
  }, [scale]);

  return (
    <div ref={frameRef} className={`overflow-hidden ${className}`} style={style}>
      <div
        ref={hostRef}
        className="origin-top-left"
        style={{
          width: `${100 * scale}%`,
          height: `${100 * scale}%`,
          transform: `scale(${1 / scale})`,
        }}
      />
    </div>
  );
}
