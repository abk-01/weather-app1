import React from 'react';
import cn from '../utils/cn';

export default function Container({
  className,
  children,
  ...rest
}: React.HTMLProps<HTMLDivElement>) {
  return (
    <div {...rest} className={cn('w-full rounded-xl flex py-4 shadow-sm', className)}>
      {children}
    </div>
  );
}
