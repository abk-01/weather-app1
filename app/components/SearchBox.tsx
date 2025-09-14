'use client';

import React from 'react';
import { IoSearch } from 'react-icons/io5';

function cx(...s: (string | undefined)[]) {
  return s.filter(Boolean).join(' ');
}

export default function SearchBox({
  className,
  value,
  onChange,
  onSubmit,
}: {
  className?: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className={cx('flex relative items-center justify-center h-10 w-full max-w-xl', className)}
    >
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Enter a city"
        className="px-4 py-2 w-full border border-white/20 bg-white/10 text-white placeholder-white/70
                   rounded-l-md focus:outline-none focus:ring-2 focus:ring-white/40 h-full"
      />
      <button
        type="submit"
        className="px-4 py-[9px] bg-white text-slate-900 rounded-r-md font-medium hover:bg-white/90 h-full"
      >
        <span className="inline-flex items-center gap-2">
          <IoSearch />
          
       Add City
        </span>
      </button>
    </form>
  );
}
