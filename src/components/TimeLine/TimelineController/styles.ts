import { media } from '@/styles/breakpoints';
import styled from 'styled-components';

export const Container = styled.div`
  width: fit-content;
  z-index: 20;
  order: 2;
  margin: 0 1.48rem;
  display: grid;
  gap: 1rem;
  ${media.desktop`
    order: 1;
    margin: 0 5rem;
  `}
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
`;

export const Text = styled.span`
  font-family: PT Sans;
  font-size: 14px;
  font-weight: 400;
  line-height: 18.12px;
  text-align: left;
  color: rgba(66, 86, 122, 1);
`;

export const Button = styled.button`
  width: 2rem;
  height: 2rem;

  svg {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 0.375rem;
    height: 0.625rem;
  }

  ${media.desktop`
    width: 3.125rem;
    height: 3.125rem;
    
    svg {
      display: flex;
      align-items: center;
      justify-content: center;
      width: .7rem;
      height: .9rem;
    }
  `}
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: 1px solid rgba(66, 86, 122, 0.5);
  border-radius: 50%;
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    opacity 0.3s ease;

  &:hover {
    background-color: white;
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;
