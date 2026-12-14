import { getHoverBlurClassNames } from "@/utils/classNames";
import { mapGenie } from "../mapLinks";
import type { CategoryItem, TrackableCategory } from "../types";

// Boatbug shares some discoveries with the Seaswimmer. A ferry visit alone doesn't unlock fast travel.
const vessel = "UnlockedBaySubmersible";

function stop(
  name: string,
  pin: number,
  discovery?: string,
  completionDetails = "Available as soon as you acquire the Seaswimmer."
): CategoryItem {
  return {
    name,
    whichAct: 2,
    completionDetails,
    parsingInfo: discovery
      ? { type: "flagAllOf", internalId: [vessel, discovery] }
      : { type: "flag", internalId: vessel },
    mapLink: mapGenie(pin),
  };
}

export const seaswimmer: TrackableCategory = {
  name: "Seaswimmer",
  descriptionMarkup: showSpoilers => {
    const spoiler = {
      className: getHoverBlurClassNames({ shouldBlur: !showSpoilers, onGroupHover: false }),
      tabIndex: showSpoilers ? undefined : 0,
    };
    return (
      <p>
        Defeat <span {...spoiler}>Plasmalax</span> <span {...spoiler}>beneath the laboratory on Gamorga</span> and lower
        the Seaswimmer to travel freely across the Undersea.
      </p>
    );
  },
  sections: [
    {
      name: "Stops",
      description: "Each stop counts as soon as you unlock its route, even before your first trip.",
      items: [
        stop("Pharloom Bay", 1116208),
        stop("Twin Isles", 1116230),
        stop("Clambite Cove", 1116231),
        stop("The Salty Shell", 1116232),
        stop("Sharpshoal Reef", 1116787, "DiscoveredLocation_Reef", "Use the telescope on the eastern Twin Isle."),
        stop(
          "The Pillars",
          1116908,
          "DiscoveredLocation_Pillars",
          "Drive Abersham away from the Salty Shell, then speak to Gurly."
        ),
        stop(
          "Gamorga",
          1116802,
          "DiscoveredLocation_Blue",
          "Use the telescope atop Clambite Cove. Give Boatbug the Lightning Bulb from Bugs Adrift for your first trip."
        ),
        stop(
          "Scourer's Fort",
          1116815,
          "DiscoveredLocation_Fort",
          "Number the bells on Sharpshoal Reef from left to right. Ring 1 twice, 3 three times, then 2 and 4 once each. Use the telescope."
        ),
        stop(
          "Saltbreak Manor",
          1116856,
          "DiscoveredLocation_Mansion",
          "Open the tower in Scourer's Fort with a Simple Key and use the telescope at the top."
        ),
        stop(
          "Drowned Depths",
          1116912,
          "DiscoveredLocation_DeepCave",
          "Accept the Sea of Sorrow wish and speak to Meego atop Scourer's Fort."
        ),
        stop(
          "Hatchery Rock",
          1116990,
          "DiscoveredLocation_Armada",
          "Return the Lodestone to Meego. This route leads through the Dauntilus and counts even after the final battle."
        ),
      ],
    },
    {
      name: "Decoration",
      items: [
        {
          name: "Bright Shells",
          whichAct: 2,
          completionDetails:
            "Free Boatbug with the Brig Key, then score at least 50 in her Flinnskipper game in Pharloom Bay. Hang the shells inside the Seaswimmer.",
          parsingInfo: { type: "flag", internalId: "SubmersibleInstalledShells" },
          mapLink: mapGenie(1117082),
        },
      ],
    },
  ],
};
