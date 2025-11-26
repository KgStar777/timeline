import { media } from '@/styles/breakpoints';
import React from 'react';
import styled from 'styled-components';

interface PaginationDotsProps {
  totalSlides: number;
  activeSlide: number;
  onDotClick?: (index: number) => void;
  isHidden?: boolean;
}

const PaginationContainer = styled.div`
  min-width: 90%;
  max-width: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
  position: absolute;
  bottom: 0;
  height: 1.6rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.8rem;
  padding: 16px 0;

  ${media.desktop`
    display: none;
  `}
`;

const Dot = styled.button<{ isActive: boolean }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  margin: 0;
  padding: 0;
  transition: all 0.3s ease;
  background-color: ${(props) => (props.isActive ? '#000' : '#ccc')};

  &:hover {
    transform: scale(1.2);
  }

  &:focus {
    outline: 2px solid #007bff;
    outline-offset: 2px;
  }
`;

export const TimelinePagination: React.FC<PaginationDotsProps> = ({
  totalSlides,
  activeSlide,
  onDotClick,
}) => {
  return (
    <PaginationContainer>
      {Array.from({ length: totalSlides }).map((_, index) => (
        <Dot
          key={index}
          isActive={index === activeSlide}
          onClick={() => onDotClick?.(index)}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </PaginationContainer>
  );
};
