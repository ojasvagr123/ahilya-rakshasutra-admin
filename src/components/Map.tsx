import { useEffect, useRef } from "react";
import L, { Map as LeafletMap, LayerGroup } from "leaflet";
type Pt = { id:number; lat:number; lon:number; type:"sms"|"url"|"voip" };
export default function Map({ points }: { points: Pt[] }) {
  const mapRef = useRef<LeafletMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const divRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!divRef.current || mapRef.current) return;
    const m = L.map(divRef.current).setView([22.7196, 75.8577], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(m);
    const layer = L.layerGroup().addTo(m);
    mapRef.current = m; layerRef.current = layer;
  }, []);
  useEffect(() => {
    if (!mapRef.current || !layerRef.current) return;
    const layer = layerRef.current; layer.clearLayers();
    points.forEach(p => {
      const color = p.type === "sms" ? "orange" : p.type === "url" ? "purple" : "red";
      L.circle([p.lat, p.lon], { radius: 120, color }).addTo(layer).bindPopup(`${p.type.toUpperCase()} #${p.id}`);
    });
  }, [points]);
  return <div ref={divRef} className="h-full w-full" />;
}
