import { useCallback, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ENCLAVES, PROPERTIES, type PropertyRecord } from './data/properties';
import { BrandMark } from './components/BrandMark';
import { Header } from './components/Header';
import { HeroWindow } from './components/HeroWindow';
import { PortfolioSection } from './components/PortfolioSection';
import { DossierDrawer } from './components/DossierDrawer';
import { InquiryForm } from './components/InquiryForm';

const FLAGSHIP = PROPERTIES[0];

export function App() {
  const [selectedProperty, setSelectedProperty] = useState<PropertyRecord | null>(null);
  const [selectedEnclave, setSelectedEnclave] = useState<string | null>(null);
  const [spotlightView, setSpotlightView] = useState<'courtyard' | 'salon'>('salon');
  const [isSwapping, setIsSwapping] = useState(false);

  const handleStep = useCallback(
    (dir: -1 | 1) => {
      if (!selectedProperty) return;
      const idx = PROPERTIES.findIndex((p) => p.id === selectedProperty.id);
      setSelectedProperty(PROPERTIES[(idx + dir + PROPERTIES.length) % PROPERTIES.length]);
    },
    [selectedProperty],
  );

  const handlePickEnclave = (name: string) => {
    setSelectedEnclave((prev) => (prev === name ? null : name));
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSwapSpotlight = (next: 'courtyard' | 'salon') => {
    if (next === spotlightView) return;
    setIsSwapping(true);
    window.setTimeout(() => {
      setSpotlightView(next);
      setIsSwapping(false);
    }, 90);
  };

  const scrollToOffice = () => {
    document.getElementById('office')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top">
      <Header onBookViewing={scrollToOffice} />

      <main>
        {/* Scroll-linked Jharokha Window-Opening Hero */}
        <HeroWindow flagship={FLAGSHIP} onInspect={setSelectedProperty} />

        {/* Royal Indigo Interactive Jaipur Enclave Atlas */}
        <section id="enclaves" className="atlas-band" aria-labelledby="atlas-heading">
          <div className="container">
            <div className="atlas-top">
              <h2 id="atlas-heading" className="atlas-heading">
                Browse by Jaipur enclave
              </h2>
              <span className="atlas-hint">Select any neighbourhood to filter holdings below</span>
            </div>

            <div className="enclave-grid">
              {ENCLAVES.map((enc) => {
                const selected = selectedEnclave === enc.name;
                return (
                  <button
                    key={enc.name}
                    type="button"
                    className={`enclave-btn${selected ? ' is-selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() => handlePickEnclave(enc.name)}
                  >
                    <span className="enclave-name">{enc.name}</span>
                    <span className="enclave-desc">{enc.character}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filterable Chalk Magazine-Spread Portfolio */}
        <PortfolioSection
          properties={PROPERTIES}
          selectedEnclave={selectedEnclave}
          onClearEnclave={() => setSelectedEnclave(null)}
          onSelect={setSelectedProperty}
        />

        {/* Deep Indigo Featured Haveli Spotlight with Plate Switcher */}
        <section id="spotlight" className="spotlight-section" aria-labelledby="spotlight-heading">
          <div className="container spotlight-grid">
            <div>
              <div className="spotlight-frame">
                <img
                  src={
                    spotlightView === 'courtyard'
                      ? FLAGSHIP.image
                      : (FLAGSHIP.secondaryImage ?? FLAGSHIP.image)
                  }
                  alt={
                    spotlightView === 'courtyard'
                      ? FLAGSHIP.imageAlt
                      : (FLAGSHIP.secondaryImageAlt ?? FLAGSHIP.imageAlt)
                  }
                  className={`spotlight-img${isSwapping ? ' is-swapping' : ''}`}
                  loading="lazy"
                />
              </div>
              <div className="plate-switcher" role="tablist" aria-label="Spotlight photo view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={spotlightView === 'courtyard'}
                  className={`switch-btn${spotlightView === 'courtyard' ? ' is-active' : ''}`}
                  onClick={() => handleSwapSpotlight('courtyard')}
                >
                  Courtyard arches
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={spotlightView === 'salon'}
                  className={`switch-btn${spotlightView === 'salon' ? ' is-active' : ''}`}
                  onClick={() => handleSwapSpotlight('salon')}
                >
                  Indigo salon
                </button>
              </div>
            </div>

            <div className="spotlight-copy">
              <h2 id="spotlight-heading" className="spotlight-title">
                {FLAGSHIP.title}
              </h2>
              <p className="spotlight-prose">{FLAGSHIP.provenanceNote}</p>

              <ul className="timeline-ledger" aria-label="Haveli restoration timeline">
                {FLAGSHIP.timeline.map((row) => (
                  <li key={row.year}>
                    <span className="yr">{row.year}</span>
                    <span>{row.event}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn btn-outline-sand"
                onClick={() => setSelectedProperty(FLAGSHIP)}
              >
                Read complete dossier
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Stone-Alabaster Private Office & Appointment Form */}
        <section id="office" className="office-section" aria-labelledby="office-heading">
          <div className="container office-grid">
            <div className="office-info-col">
              <h2 id="office-heading" className="section-title">
                Jaipur private office
              </h2>
              <p className="section-lead">
                Floor plans, patta summaries, and accompanied site visits across Jaipur are arranged
                strictly by appointment. Record a sample inquiry below to inspect the flow.
              </p>

              <div className="office-details-grid">
                <div>
                  <h3 className="office-detail-head">Civil Lines desk</h3>
                  <p className="office-detail-text">
                    18 Bhawani Singh Road
                    <br />
                    Civil Lines, Jaipur 302006
                    <br />
                    Rajasthan, India
                  </p>
                </div>
                <div>
                  <h3 className="office-detail-head">Appointments</h3>
                  <p className="office-detail-text">
                    Tuesday to Sunday
                    <br />
                    10:30 AM – 6:30 PM IST
                  </p>
                </div>
                <div>
                  <h3 className="office-detail-head">Desk email</h3>
                  <p className="office-detail-text">jaipur@wrotxproperties.example</p>
                </div>
                <div>
                  <h3 className="office-detail-head">Telephone</h3>
                  <p className="office-detail-text tabular">+91 141 000 1921 (demo)</p>
                </div>
              </div>
            </div>

            <div className="office-form-box">
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-cols">
            <div>
              <a href="#top" className="brand-lockup">
                <BrandMark />
                <span className="brand-title">Wrotx Properties</span>
              </a>
              <p
                style={{
                  marginTop: 14,
                  maxWidth: '38ch',
                  fontSize: '0.92rem',
                  lineHeight: 1.6,
                  color: 'var(--ink-indigo-muted)',
                }}
              >
                Heritage havelis, Aravalli estates, and sandstone developments across Jaipur,
                Rajasthan curated for enduring ownership.
              </p>
            </div>

            <div>
              <h3 className="footer-col-head">Enclaves</h3>
              <ul className="footer-list">
                <li>
                  <a href="#enclaves" onClick={() => handlePickEnclave('Civil Lines')}>
                    Civil Lines
                  </a>
                </li>
                <li>
                  <a href="#enclaves" onClick={() => handlePickEnclave('Amber Road')}>
                    Amber Road
                  </a>
                </li>
                <li>
                  <a href="#enclaves" onClick={() => handlePickEnclave('Rambagh')}>
                    Rambagh
                  </a>
                </li>
                <li>
                  <a href="#enclaves" onClick={() => handlePickEnclave('C-Scheme')}>
                    C-Scheme
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-head">Archive</h3>
              <ul className="footer-list">
                <li>
                  <a href="#portfolio">All Jaipur holdings</a>
                </li>
                <li>
                  <a href="#spotlight">Featured haveli</a>
                </li>
                <li>
                  <a href="#office">Private office</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer-col-head">Jaipur</h3>
              <ul className="footer-list">
                <li>Bhawani Singh Road</li>
                <li>Jaipur 302006, Rajasthan</li>
                <li>jaipur@wrotxproperties.example</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>Wrotx Properties · Jaipur, Rajasthan</span>
            <span>All listings, pricing in ₹ Cr, and patta references are illustrative samples</span>
          </div>
        </div>
      </footer>

      <DossierDrawer
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onStep={handleStep}
      />
    </div>
  );
}

export default App;
