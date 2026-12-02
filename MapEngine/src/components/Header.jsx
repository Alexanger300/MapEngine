const links = [
  ["presentation", "Présentation"],
  ["assetspresentation","Assets"]
];

export default function Header() {
  return (
    <header>
      <div className="brand">MAP ENGINE</div>
      <nav>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`}>{label}</a>
        ))}
      </nav>
    </header>
  );
}