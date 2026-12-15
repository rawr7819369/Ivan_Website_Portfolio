import Badge from "./Badge";

export type SkillGroup = {
  /** Optional proficiency or grouping label, e.g. "Intermediate". */
  label?: string;
  items: string[];
};

export type SkillCategoryProps = {
  title: string;
  /** Flat list. Ignored when `groups` is provided. */
  items?: string[];
  /** Labeled groups rendered as separate rows inside the card. */
  groups?: SkillGroup[];
  /** Optional mono index shown at the right of the header. */
  index?: string;
};

export default function SkillCategory({ title, items = [], groups, index }: SkillCategoryProps) {
  const rows: SkillGroup[] = groups && groups.length > 0 ? groups : [{ items }];

  return (
    <article className="ds-skill">
      <div className="ds-skill__head">
        <h3 className="ds-skill__title">{title}</h3>
        {index ? <span className="ds-skill__index">{index}</span> : null}
      </div>
      <div className="ds-skill__body">
        {rows.map((group, rowIndex) => (
          <div className="ds-skill__group" key={group.label ?? rowIndex}>
            {group.label ? <span className="ds-skill__group-label">{group.label}</span> : null}
            <ul className="ds-skill__items">
              {group.items.map((item) => (
                <li key={item}>
                  <Badge variant="subtle">{item}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
