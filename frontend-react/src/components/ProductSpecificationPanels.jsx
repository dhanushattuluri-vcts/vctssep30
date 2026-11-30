export default function ProductSpecificationPanels({
  groups,
  activeGroup,
  onSelect,
  idPrefix,
  revealClass = 'scroll-reveal-item',
  children,
}) {
  const panelId = `${idPrefix}-spec-panel`;
  const headingId = `${panelId}-heading`;

  return (
    <>
      <nav className={`som-spec-tabs ${revealClass}`} aria-label="Specification categories">
        {groups.map((group) => {
          const isActive = activeGroup.id === group.id;
          return (
            <button
              key={group.id}
              type="button"
              className={`som-spec-tab${isActive ? ' is-active' : ''}`}
              onClick={() => onSelect(group.id)}
              aria-pressed={isActive}
              id={`${idPrefix}-spec-tab-${group.id}`}
              aria-controls={panelId}
            >
              <span className="som-spec-tab-icon" aria-hidden="true">{group.icon}</span>
              <span>{group.label}</span>
            </button>
          );
        })}
      </nav>
      <div className={`som-spec-panel ${revealClass}`} id={panelId} role="region" aria-labelledby={headingId}>
        <div className="som-spec-panel-header">
          <span className="som-spec-panel-icon" aria-hidden="true">{activeGroup.icon}</span>
          <h3 id={headingId}>{activeGroup.label}</h3>
        </div>
        <table className="som-spec-table" aria-label={`${activeGroup.label} specifications`}>
          <tbody>
            {activeGroup.specs.map(({ name, value }) => (
              <tr key={name} className="som-spec-row">
                <th scope="row" className="som-spec-name">{name}</th>
                <td className="som-spec-value">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {children}
      </div>
    </>
  );
}
