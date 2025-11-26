import { media } from '@/styles/breakpoints';
import styled from 'styled-components';

export const TimelineBox = styled.div`
  position: relative;
  max-width: 90rem;
  height: 100%;
  max-height: 100%;
  margin: auto;

  ${media.desktop`
    margin: 0;
    padding: 0;
    position: relative;
    max-width: 90rem;
    max-height: 100%;
    border-left: 1px solid rgba(0, 0, 0, 0.1);
    border-right: 1px solid rgba(0, 0, 0, 0.1);
    margin: auto;

    &::before {
        content: '';
        position: absolute;
        left: 50%;
        width: 1px;
        background-color: rgba(0, 0, 0, 0.1);
        height: 100%;
        transform: translateX(-50%);
    }
  `}
`;
