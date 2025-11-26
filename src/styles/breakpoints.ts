import { css } from 'styled-components';

export const breakpoints = {
  xs: '0px',
  mobile: '320px',
  desktop: '768px',
};

export const media = {
  mobile: (...args: Parameters<typeof css>) => css`
    @media (min-width: ${breakpoints.mobile}) {
      ${css(...args)}
    }
  `,
  desktop: (...args: Parameters<typeof css>) => css`
    @media (min-width: ${breakpoints.desktop}) {
      ${css(...args)}
    }
  `,
};
