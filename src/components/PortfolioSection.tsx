import { useMemo, useState } from 'react';
import { LayoutGrid, List, Search, X } from 'lucide-react';
import { CATEGORIES, type PropertyCategory, type PropertyRecord } from '../data/properties';

interface PortfolioSectionProps {
  properties: PropertyRecord[];
  selectedEnclave: string | null;
  onClearEnclave: () => void;
  onSelect: (property: PropertyRecord) => void;
}

function dotClass(status: PropertyRecord['status']): string {
  if (status === 'Available') return 'dot-status';
  if (status === 'Pre-release' || status === 'Private allocation') return 'dot-status is-sindoor';
  return 'dot-status is-muted';
}

export function PortfolioSection({
  properties,
  selectedEnclave,
  onClearEnclave,
  onSelect,
}: PortfolioSectionProps) {
  const [category, setCategory] = useState<'All' | PropertyCategory>('All');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'plates' | 'ledger'>('plates');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((item) => {
      if (selectedEnclave && item.enclave !== selectedEnclave) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.enclave.toLowerCase().includes(q) ||
        item.deedCode.toLowerCase().includes(q) ||
        item.addressLine.toLowerCase().includes(q) ||
        item.architect.toLowerCase().includes(q)
      );
    });
  }, [properties, selectedEnclave, category, query]);

  const showLeadSpread =
    mode === 'plates' && category === 'All' && !selectedEnclave && !query.trim() && filtered.length >= 4;
  const leadItem = showLeadSpread ? filtered[0] : null;
  const gridItems = showLeadSpread ? filtered.slice(1) : filtered;

  return (
    <section id="portfolio" className="portfolio-section" aria-labelledby="portfolio-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="portfolio-heading" className="section-title">
            Jaipur estates &amp; projects
          </h2>
          <p className="section-lead">
            Restored heritage havelis, Aravalli hillside estates, and contemporary sandstone
            commissions documented across Jaipur. Select any holding to read its full dossier.
          </p>
        </div>

        <div className="toolbar">
          <div className="tab-row" role="tablist" aria-label="Filter by typology">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`tab-pill${category === cat ? ' is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="toolbar-controls">
            <label className="search-box" aria-label="Search Jaipur holdings">
              <Search size={15} strokeWidth={1.5} aria-hidden="true" />
              <input
                type="search"
                className="search-field"
                placeholder="Search enclave or deed"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>

            <div className="mode-switch" role="group" aria-label="View mode">
              <button
                type="button"
                className={`mode-btn${mode === 'plates' ? ' is-active' : ''}`}
                aria-pressed={mode === 'plates'}
                onClick={() => setMode('plates')}
              >
                <LayoutGrid size={14} strokeWidth={1.5} aria-hidden="true" />
                Plates
              </button>
              <button
                type="button"
                className={`mode-btn${mode === 'ledger' ? ' is-active' : ''}`}
                aria-pressed={mode === 'ledger'}
                onClick={() => setMode('ledger')}
              >
                <List size={14} strokeWidth={1.5} aria-hidden="true" />
                Ledger
              </button>
            </div>
          </div>
        </div>

        {selectedEnclave && (
          <div className="active-enclave-bar">
            <span>
              Filtered by Jaipur enclave: <strong>{selectedEnclave}</strong>
            </span>
            <button type="button" className="clear-chip" onClick={onClearEnclave}>
              <X size={13} strokeWidth={1.75} aria-hidden="true" />
              Clear enclave
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="empty-panel" role="status">
            <h3 style={{ fontSize: '1.6rem', color: 'var(--surface-indigo)' }}>
              No matching Jaipur holdings
            </h3>
            <p style={{ maxWidth: '42ch', color: 'var(--ink-secondary)' }}>
              Reset the enclave filter, typology tab, or search term to view all five curated
              properties.
            </p>
            <button
              type="button"
              className="btn btn-outline-indigo btn-sm"
              onClick={() => {
                setCategory('All');
                setQuery('');
                onClearEnclave();
              }}
            >
              Show all estates
            </button>
          </div>
        ) : mode === 'plates' ? (
          <>
            {leadItem && (
              <button
                type="button"
                className="lead-spread"
                onClick={() => onSelect(leadItem)}
                aria-label={`Open full dossier for ${leadItem.title}`}
              >
                <div className="spread-media">
                  <img
                    src={leadItem.image}
                    alt={leadItem.imageAlt}
                    className="spread-img"
                    loading="eager"
                  />
                  <span className="status-tag">{leadItem.status}</span>
                </div>

                <div className="spread-copy">
                  <span className="ref-code" style={{ color: 'var(--accent-sindoor)' }}>
                    {leadItem.deedCode} · {leadItem.enclave}
                  </span>
                  <h3 className="spread-title">{leadItem.title}</h3>
                  <p className="spread-desc">{leadItem.summary}</p>
                  <div className="spread-specs">
                    <div>
                      <span className="spec-k">Guide price (sample)</span>
                      <span className="spec-v">{leadItem.priceCr}</span>
                    </div>
                    <div>
                      <span className="spec-k">Plot / built-up</span>
                      <span className="spec-v">
                        {leadItem.builtUpSqFt.toLocaleString('en-IN')} sq ft
                      </span>
                    </div>
                  </div>
                  <span className="link-underline" style={{ alignSelf: 'flex-start' }}>
                    Inspect full dossier
                  </span>
                </div>
              </button>
            )}

            <div className="cards-grid-3">
              {gridItems.map((item) => {
                const isAccent =
                  item.status === 'Pre-release' || item.status === 'Private allocation';
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="estate-card"
                    onClick={() => onSelect(item)}
                    aria-label={`Open dossier for ${item.title} in ${item.enclave}, Jaipur`}
                  >
                    <div className="estate-frame">
                      <div className="estate-media">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="estate-img"
                          loading="lazy"
                        />
                        <span className={`status-tag${isAccent ? ' is-sindoor' : ''}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>

                    <div className="estate-body">
                      <div className="estate-meta-top">
                        <span className="ref-code">{item.deedCode}</span>
                        <span>{item.enclave}</span>
                      </div>
                      <h3 className="estate-title">{item.title}</h3>
                      <p className="estate-loc">
                        {item.category} · {item.yearBuilt}
                      </p>
                      <div className="estate-foot">
                        <span className="estate-price">{item.priceCr}</span>
                        <span className="estate-area">
                          {item.builtUpSqFt.toLocaleString('en-IN')} sq ft
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="ledger-wrap">
            <table className="ledger-table">
              <thead>
                <tr>
                  <th scope="col">Deed</th>
                  <th scope="col">Estate &amp; enclave</th>
                  <th scope="col">Typology</th>
                  <th scope="col">Era</th>
                  <th scope="col" className="num">
                    Built-up
                  </th>
                  <th scope="col" className="num">
                    Guide (sample)
                  </th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="ledger-row"
                    tabIndex={0}
                    onClick={() => onSelect(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelect(item);
                      }
                    }}
                  >
                    <td className="ref-code">{item.deedCode}</td>
                    <td>
                      <span className="ledger-estate-name">{item.title}</span>
                      <span className="ledger-sub">{item.addressLine}</span>
                    </td>
                    <td>{item.category}</td>
                    <td className="tabular">{item.yearBuilt}</td>
                    <td className="num">{item.builtUpSqFt.toLocaleString('en-IN')} sq ft</td>
                    <td className="num" style={{ fontWeight: 600, color: 'var(--surface-indigo)' }}>
                      {item.priceCr}
                    </td>
                    <td>
                      <span className={dotClass(item.status)} aria-hidden="true" />
                      {item.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="archive-foot">
          <span className="tabular">
            Showing {filtered.length} of {properties.length} Jaipur holdings
          </span>
          <span>All prices, patta codes, and records are illustrative samples</span>
        </div>
      </div>
    </section>
  );
}
