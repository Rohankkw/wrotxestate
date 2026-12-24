import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PropertyRecord } from '../data/properties';
import { InquiryForm } from './InquiryForm';

interface DossierDrawerProps {
  property: PropertyRecord | null;
  onClose: () => void;
  onStep: (dir: -1 | 1) => void;
}

export function DossierDrawer({ property, onClose, onStep }: DossierDrawerProps) {
  const [tab, setTab] = useState<'plate' | 'provenance' | 'viewing'>('plate');
  const [swapping, setSwapping] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = property !== null;

  useEffect(() => {
    if (open) {
      setTab('plate');
      window.setTimeout(() => closeRef.current?.focus(), 60);
    }
  }, [open, property?.id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'ArrowRight') onStep(1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, onStep]);

  const changeTab = (next: 'plate' | 'provenance' | 'viewing') => {
    if (next === tab) return;
    setSwapping(true);
    window.setTimeout(() => {
      setTab(next);
      setSwapping(false);
    }, 80);
  };

  return (
    <>
      <div className={`drawer-scrim${open ? ' is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside
        className={`dossier-sheet${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        aria-hidden={!open}
      >
        {property && (
          <>
            <div className="sheet-header">
              <span className="ref-code">
                {property.deedCode} · {property.enclave}, Jaipur
              </span>
              <div className="sheet-actions">
                <button
                  type="button"
                  className="sheet-icon-btn"
                  aria-label="Previous estate"
                  onClick={() => onStep(-1)}
                >
                  <ChevronLeft size={16} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  className="sheet-icon-btn"
                  aria-label="Next estate"
                  onClick={() => onStep(1)}
                >
                  <ChevronRight size={16} strokeWidth={1.5} />
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  className="sheet-icon-btn"
                  aria-label="Close dossier"
                  onClick={onClose}
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="sheet-tabs" role="tablist" aria-label="Dossier sections">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'plate'}
                className={`sheet-tab${tab === 'plate' ? ' is-active' : ''}`}
                onClick={() => changeTab('plate')}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'provenance'}
                className={`sheet-tab${tab === 'provenance' ? ' is-active' : ''}`}
                onClick={() => changeTab('provenance')}
              >
                Provenance &amp; materials
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'viewing'}
                className={`sheet-tab${tab === 'viewing' ? ' is-active' : ''}`}
                onClick={() => changeTab('viewing')}
              >
                Book viewing
              </button>
            </div>

            <div className="sheet-body">
              <div className={`sheet-stack${swapping ? ' is-swapping' : ''}`}>
                <div>
                  <h2 id="sheet-title" style={{ fontSize: '2.1rem', color: 'var(--surface-indigo)', lineHeight: 1.08 }}>
                    {property.title}
                  </h2>
                  <p style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>{property.addressLine}</p>
                </div>

                {tab === 'plate' && (
                  <>
                    <div className="estate-frame">
                      <img
                        src={property.image}
                        alt={property.imageAlt}
                        style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                      />
                    </div>
                    <p style={{ fontSize: '0.98rem', lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
                      {property.summary}
                    </p>
                    <div className="sheet-spec-grid">
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Guide price (sample)</span>
                        <span className="spec-v">{property.priceCr}</span>
                      </div>
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Built-up area</span>
                        <span className="spec-v">
                          {property.builtUpSqFt.toLocaleString('en-IN')} sq ft
                        </span>
                      </div>
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Land / plot</span>
                        <span className="spec-v">{property.plotSize}</span>
                      </div>
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Era &amp; status</span>
                        <span className="spec-v">
                          {property.yearBuilt} · {property.status}
                        </span>
                      </div>
                    </div>
                    {property.secondaryImage && (
                      <div className="estate-frame">
                        <img
                          src={property.secondaryImage}
                          alt={property.secondaryImageAlt ?? property.title}
                          style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                        />
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-sindoor" onClick={() => changeTab('viewing')}>
                        Schedule private viewing
                      </button>
                      <button type="button" className="btn btn-outline-indigo" onClick={() => changeTab('provenance')}>
                        Read provenance record
                      </button>
                    </div>
                  </>
                )}

                {tab === 'provenance' && (
                  <>
                    <div className="sheet-spec-grid">
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Architect / workshop</span>
                        <span className="spec-v">{property.architect}</span>
                      </div>
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Tenure</span>
                        <span className="spec-v">{property.tenure}</span>
                      </div>
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Deed reference</span>
                        <span className="spec-v ref-code">{property.deedCode}</span>
                      </div>
                      <div className="sheet-spec-cell">
                        <span className="spec-k">Coordinates</span>
                        <span className="spec-v ref-code">{property.coordinates}</span>
                      </div>
                    </div>

                    <div>
                      <h3 style={{ fontSize: '1.3rem', color: 'var(--surface-indigo)', marginBottom: 8 }}>
                        Architectural record
                      </h3>
                      <p style={{ fontSize: '0.96rem', lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
                        {property.provenanceNote}
                      </p>
                    </div>

                    <div>
                      <h3 style={{ fontSize: '1.3rem', color: 'var(--surface-indigo)', marginBottom: 10 }}>
                        Regional materials
                      </h3>
                      <ul className="mat-list">
                        {property.materials.map((m) => (
                          <li key={m} className="mat-tag">
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 style={{ fontSize: '1.3rem', color: 'var(--surface-indigo)', marginBottom: 8 }}>
                        Restoration ledger
                      </h3>
                      <ul className="sheet-timeline">
                        {property.timeline.map((row) => (
                          <li key={row.year + row.event}>
                            <span className="yr">{row.year}</span>
                            <span>{row.event}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {tab === 'viewing' && (
                  <>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                      Arrange a discreet visit or request the full floor dossier for{' '}
                      <strong>{property.title}</strong> ({property.enclave}, Jaipur). Demo form
                      only; no external email is dispatched.
                    </p>
                    <InquiryForm
                      key={property.id}
                      defaultEstate={`${property.deedCode} — ${property.title}`}
                      compact
                    />
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
