const links = [
  ["presentation", "Présentation"],
  ["assetspresentation","Assets"],
  ["teampresentation","L'Équipe"]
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