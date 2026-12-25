export const COLOR_MAP: { [key: string]: string } = {
  spacegray: '#4c4c4c',
  yellow: '#ffe681',
  red: '#a50011',
  midnightgreen: '#4e5851',
  gold: '#fcdbc1',
  silver: '#f5f5f0',
  black: '#000000',
  rosegold: '#e6c7c2',
  coral: '#ee7762',
  white: '#ffffff',
  purple: '#b8afe6',
  midnight: '#171e27',
  spaceblack: '#201d24',
  blue: '#043458',
  pink: '#fae0d8',
  alphinegreen: '#505f4e',
  green: '#e1f8dc',
  graphite: '#5c5b57',
  sierrablue: '#9bb5ce',
  pacificblue: '#2e4755',
  skyblue: '#a7c1d9',
  starlight: '#f0e5d3',
};

// The data spells some colours in two ways: "spacegray" and "space gray".
export const getColorHex = (color: string): string =>
  COLOR_MAP[color.toLowerCase().replace(/[\s-]+/g, '')] || '#89939a';
