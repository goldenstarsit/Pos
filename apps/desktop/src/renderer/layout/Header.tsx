interface HeaderProps {
  title: string;
}

export default function Header({
  title
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header-left">
        <h1>{title}</h1>

        <span className="app-header-version">
          v0.1.0
        </span>
      </div>

      <div className="app-header-right">
        Ready
      </div>
    </header>
  );
}
