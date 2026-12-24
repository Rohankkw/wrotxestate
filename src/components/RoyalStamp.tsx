interface RoyalStampProps {
  caption?: string;
  size?: number;
}

export function RoyalStamp({ caption = 'Jaipur Deed', size = 66 }: RoyalStampProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: '#8F2436',
        border: '1px solid rgba(250, 247, 242, 0.36)',
        display: 'grid',
        placeItems: 'center',
        color: '#FAF7F2',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: size - 12,
          height: size - 12,
          borderRadius: '50%',
          border: '1px solid rgba(250, 247, 242, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          lineHeight: 1.02,
        }}
      >
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>W</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.42rem', marginTop: 2 }}>
          {caption}
        </span>
      </div>
    </div>
  );
}
