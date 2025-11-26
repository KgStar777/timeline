import { media } from '@/styles/breakpoints';
import styled from 'styled-components';

export const Container = styled.div`
  overflow: hidden;
  position: relative;
  max-width: 100%;
  width: 100%;
  height: auto;
  margin-top: 2.2rem;
  margin-bottom: 2rem;
  ${media.mobile`
  margin-top: 3.92rem;
  margin-bottom: 3.72rem;
  `}
  ${media.desktop`
  margin-top: -2.875rem;
  margin-bottom: -3rem;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 100%;
    height: 1px;
    background-color: rgba(0, 0, 0, 0.1);
    transform: translateY(-50%);
  }
  `}
`;

export const CircleContainer = styled.div`
  display: none;

  ${media.desktop`
    display: block;
    position: relative;
    width: 33.125rem;
    height: 33.125rem;
    margin: auto;
    border-radius: 50%;
    border: 1px solid rgba(66, 86, 122, 0.2);
    z-index: 9;
    rotate: 30deg;
  `}
`;

export const CenterDisplay = styled.div`
  position: relative;
  max-width: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;

  ${media.desktop`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 973px;
    text-align: center;
    z-index: 5;

    transition:
      transform 0.3s ease,
      opacity 0.3s ease;
  `}
`;
