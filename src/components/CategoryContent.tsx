import type { CategorySection, DictMapWithSaveData, ItemPath, NormalizedItem } from "@/dictionary/types";
import { filterSections, type Filters, type ItemWithPath } from "@/utils/collection";
import { MapButton } from "./ui/MapButton";
import { LazyImage } from "./ui/LazyImage";
import { TAB_GROUPS } from "./categories";
import collectedFull from "@/assets/ui/collected-full.png";
import collectedEmpty from "@/assets/ui/collected-empty.png";

function Description({
  description,
  descriptionMarkup,
  spoilers,
  section,
}: Pick<CategorySection, "description" | "descriptionMarkup"> & { spoilers: boolean; section?: unknown }) {
  return (
    <>
      {description && <p>{description}</p>}
      {descriptionMarkup && (
        <div>{typeof descriptionMarkup === "function" ? descriptionMarkup(spoilers, section) : descriptionMarkup}</div>
      )}
    </>
  );
}

function EntryImage({ item, journal }: { item: NormalizedItem; journal: boolean }) {
  const meta = item.saveMeta?.journalMeta;
  const completed = journal ? meta?.hasBeenCompleted : item.saveMeta?.unlocked;
  const image = item.additionalMeta?.imageAsset;
  return (
    <div className="entry-image">
      {image && (
        <LazyImage src={image} alt={item.name} className={image.startsWith("reelbugs/") ? "reelbug-icon" : undefined} />
      )}
      {completed && (
        <LazyImage src="journal/Completed_Entry_Border.png" alt="Completed Entry Ring" className="completion-ring" />
      )}
      {journal && meta?.hasBeenEncountered && !completed && (
        <small>
          {meta.killsAchieved} / {item.additionalMeta?.killsRequired}
        </small>
      )}
    </div>
  );
}

function CollectionStatus({ item, journal }: { item: NormalizedItem; journal: boolean }) {
  if (item.additionalMeta?.imageAsset) return <EntryImage item={item} journal={journal} />;
  const collected = item.saveMeta?.unlocked;
  return (
    <img
      className="collection-status"
      src={collected ? collectedFull : collectedEmpty}
      alt={collected ? "Collected" : "Not collected"}
      title={collected ? "Collected" : "Not collected"}
      width={24}
      height={24}
    />
  );
}

function ItemTable({
  items,
  categoryName,
  sectionName,
  spoilers,
  browse,
  onToggle,
}: {
  items: ItemWithPath[];
  categoryName: string;
  sectionName?: string;
  spoilers: boolean;
  browse: boolean;
  onToggle?: (path: ItemPath) => void;
}) {
  const journal = categoryName === "Hunter's Journal",
    bosses = categoryName === "Bosses";
  const showCompletion = TAB_GROUPS.core.some(tab => tab.tabId === categoryName);
  const hasPortraits = items.some(item => item.additionalMeta?.imageAsset);
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={`${categoryName} entries`}>
      <table>
        <thead>
          <tr>
            <th scope="col">{hasPortraits ? "Entry" : "Collected"}</th>
            {showCompletion && <th scope="col">Completion</th>}
            <th scope="col">Name</th>
            {journal ? (
              <>
                {!browse && !onToggle && <th scope="col">Kills Achieved</th>}
                <th scope="col">Kills Required</th>
              </>
            ) : (
              <>
                <th scope="col">Details</th>
                <th scope="col">Act</th>
              </>
            )}
            <th scope="col">Map</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const collected = !!item.saveMeta?.unlocked;
            const blur = !collected && !spoilers ? "spoiler" : undefined;
            const meta = item.additionalMeta;
            const related = meta?.completesEntries?.length
              ? `This entry also completes: ${meta.completesEntries.join(", ")}`
              : meta?.completedByEntry || meta?.completedBy
                ? `This entry is also completed by completing ${meta.completedByEntry ?? meta.completedBy}`
                : undefined;
            return (
              <tr
                key={JSON.stringify([item.name, item.whichAct, item.parsingInfo])}
                data-index={index}
                title={journal ? related : undefined}
              >
                <td className={meta?.imageAsset ? blur : undefined}>
                  {onToggle ? (
                    <button
                      type="button"
                      className="collection-toggle"
                      aria-pressed={collected}
                      aria-label={`${collected ? "Unmark" : "Mark"} ${item.name} as ${journal || bosses ? "completed" : "collected"}`}
                      title={collected ? "Click to unmark" : "Click to mark"}
                      onClick={() => onToggle(item.path)}
                    >
                      <CollectionStatus item={item} journal={journal} />
                    </button>
                  ) : (
                    <CollectionStatus item={item} journal={journal} />
                  )}
                </td>
                {showCompletion && (
                  <td className="completion-percentage">
                    {item.completionPercent ? `+${item.completionPercent}%` : ""}
                  </td>
                )}
                <td className={blur}>
                  {item.name}
                  {journal && item.completionDetails && <div>{item.completionDetails}</div>}
                </td>
                {journal ? (
                  <>
                    {!browse && !onToggle && <td className={blur}>{item.saveMeta?.journalMeta?.killsAchieved ?? 0}</td>}
                    <td className={blur}>{meta?.killsRequired ?? "N/A"}</td>
                  </>
                ) : (
                  <>
                    <td className={blur}>{item.completionDetails}</td>
                    <td className={blur}>{item.whichAct}</td>
                  </>
                )}
                <td className={blur}>
                  <MapButton
                    mapLink={item.mapLink}
                    titleName={[categoryName, sectionName, item.name].filter(Boolean).join(" / ")}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function CategoryContent({
  name,
  data,
  filters,
  browse,
  onToggle,
}: {
  name: string;
  data: DictMapWithSaveData;
  filters: Filters;
  browse: boolean;
  onToggle?: (path: ItemPath) => void;
}) {
  const category = data.allItems[name];
  if (!category) return <p>Category "{name}" not found.</p>;
  const sections = filterSections(category, data, filters, browse);
  const hasItems = sections.some(section => section.items.length);
  const flat = name === "Hunter's Journal" || name === "Bosses";
  return (
    <section>
      <h2>{name}</h2>
      <Description {...category} spoilers={filters.showSpoilers} />
      {!hasItems ? (
        <p>No items match the current filters.</p>
      ) : flat ? (
        <ItemTable
          items={sections.flatMap(section => section.items)}
          categoryName={name}
          spoilers={filters.showSpoilers}
          browse={browse}
          onToggle={onToggle}
        />
      ) : (
        sections
          .filter(section => section.items.length)
          .map(section => (
            <section key={section.name}>
              {sections.length > 1 && (
                <>
                  <h3>{section.name}</h3>
                  <Description
                    {...section}
                    spoilers={filters.showSpoilers}
                    section={section.name === "Quills" ? section : undefined}
                  />
                </>
              )}
              {/* Quills are summarised by their description, but manual tracking needs a row to tick. */}
              {(section.name !== "Quills" || onToggle) && (
                <ItemTable
                  items={section.items}
                  categoryName={name}
                  sectionName={sections.length > 1 ? section.name : undefined}
                  spoilers={filters.showSpoilers}
                  browse={browse}
                  onToggle={onToggle}
                />
              )}
            </section>
          ))
      )}
    </section>
  );
}
