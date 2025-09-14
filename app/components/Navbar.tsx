'use client';

import SearchBox from './SearchBox';

export default function Navbar({
  value,
  onChange,
  onSubmit,
}: {
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
}) {
  return (
    <nav className="max-w-3xl mx-auto px-3 pt-10 pb-8 text-white">
      <h2 className="text-center text-2xl font-semibold mb-5">Weather App</h2>
      <SearchBox value={value} onChange={onChange} onSubmit={onSubmit} />
    </nav>
  );
}
