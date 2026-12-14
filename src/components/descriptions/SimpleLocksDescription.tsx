import { MapButton } from "@/components/ui";
import { mapGenie } from "@/dictionary/mapLinks";
import { getHoverBlurClassNames } from "@/utils";

const simpleLockLocations = [
  { name: "Wormways", mapLink: mapGenie(478090) },
  { name: "Deep Docks", mapLink: mapGenie(476922) },
  { name: "Sinner's Road", mapLink: mapGenie(478342) },
  { name: "High Halls", mapLink: mapGenie(478911) },
  { name: "Scourer's Fort", mapLink: mapGenie(1116854) },
];

interface SimpleLocksDescriptionProps {
  showSpoilers?: boolean;
}

export const SimpleLocksDescription = ({ showSpoilers = false }: SimpleLocksDescriptionProps) => {
  const blurClassNames = getHoverBlurClassNames({ shouldBlur: !showSpoilers, onGroupHover: false });
  return (
    <p>
      Each Simple Key opens one lock. There are <span className={blurClassNames}>five</span> locks across{" "}
      {simpleLockLocations.map((location, index) => (
        <span key={location.name}>
          <MapButton mapLink={location.mapLink} titleName={`Simple Lock · ${location.name}`} className={blurClassNames}>
            {location.name}
          </MapButton>
          {index < simpleLockLocations.length - 1 && (index === simpleLockLocations.length - 2 ? ", and " : ", ")}
        </span>
      ))}
      .
    </p>
  );
};
