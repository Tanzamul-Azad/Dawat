export default function NotFound() {
  return (
    <main
      style={{
        maxWidth: 520,
        margin: '10vh auto',
        padding: '28px 22px',
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <h1 style={{ fontSize: 22, marginBottom: 10 }}>এই আমন্ত্রণটি পাওয়া যাচ্ছে না।</h1>
      <p style={{ color: '#5c5550', lineHeight: 1.6, marginBottom: 20 }}>
        লিংকটি যাচাই করুন অথবা আয়োজকের কাছ থেকে নতুন আমন্ত্রণের লিংক নিন।
      </p>
      <a
        href="/"
        style={{
          display: 'inline-block',
          padding: '10px 20px',
          borderRadius: 999,
          background: '#6e2339',
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        দাওয়াতের হোমে যান
      </a>
    </main>
  );
}
