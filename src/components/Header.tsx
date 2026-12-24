import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onBookViewing: () => void;
}

export function Header({ onBookViewing }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <>
      <header className="masthead">
        <div className="container masthead-inner">
          <a href="#top" className="brand-lockup" onClick={close}>
            <BrandMark />
            <span className="brand-title">Wrotx Properties</span>
          </a>

          <nav className="masthead-nav" aria-label="Primary">
            <a href="#enclaves" className="masthead-link">
              Jaipur enclaves
            </a>
            <a href="#portfolio" className="masthead-link">
              Estates
            </a>
            <a href="#spotlight" className="masthead-link">
              Featured haveli
            </a>
            <a href="#office" className="masthead-link">
              Private office
            </a>
          </nav>

          <div className="masthead-actions">
            <button
              type="button"
              className="btn btn-sindoor btn-sm masthead-desktop-cta"
              onClick={onBookViewing}
            >
              Book viewing
            </button>

            <button
              type="button"
              className="menu-toggle-btn"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-nav-sheet${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <a href="#enclaves" className="mobile-nav-item" onClick={close}>
          Jaipur enclaves
        </a>
        <a href="#portfolio" className="mobile-nav-item" onClick={close}>
          Estates
        </a>
        <a href="#spotlight" className="mobile-nav-item" onClick={close}>
          Featured haveli
        </a>
        <a href="#office" className="mobile-nav-item" onClick={close}>
          Private office
        </a>
        <button
          type="button"
          className="btn btn-sindoor"
          onClick={() => {
            close();
            onBookViewing();
          }}
        >
          Book private viewing
        </button>
      </div>
    </>
  );
}
