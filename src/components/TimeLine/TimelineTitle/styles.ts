import { media } from '@/styles/breakpoints';
import styled from 'styled-components';

export const Title = styled.div<{ color: string }>`
  color: ${(props) => props.color};
  font-family: PT Sans;
  font-variant-numeric: tabular-nums;
  font-size: 3rem;
  line-height: 3.4rem;
  font-weight: 700;

  ${media.mobile`
    font-size: 4.8rem;
    font-weight: 700;
    line-height: 5.2rem;
    letter-spacing: -0.02em;
  `}

  ${media.desktop`
    font-size: 12.5rem;
    font-weight: 700;
    line-height: 10rem;
    letter-spacing: -0.02em;
  `}
`;
