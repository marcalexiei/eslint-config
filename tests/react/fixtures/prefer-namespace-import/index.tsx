import React from 'react';

export function Test(): React.JSX.Element {
  const id = React.useId();
  return <div id={id} />;
}
