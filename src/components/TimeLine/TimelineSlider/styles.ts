import { media } from '@/styles/breakpoints';

import styled from 'styled-components';
import { Swiper, SwiperSlide } from 'swiper/react';

export const HorizontalLine = styled.div`
  width: 100%;
  height: 0;
  border-bottom: 1px solid #c7cdd9;
  margin-bottom: 1rem;
  margin-top: 0rem;

  ${media.desktop`
    display: none;
    height: 0;
  `}
`;

export const Wrapper = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;

  ${media.desktop`
    height: auto;
  `}
`;

export const Container = styled.div`
  overflow: hidden;
  order: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 3rem 1.48rem;

  ${media.desktop`
    order: 2;
    margin: 6rem 1.4rem;
  `}
`;

export const SliderWrapper = styled.div`
  ${media.mobile`
    width: 100%;
    min-height: 18vh;
  `}
  ${media.desktop`
    width: 92%;
  `}
`;

export const StyledSwiper = styled(Swiper)`
  width: 100%;
`;

export const StyledSlide = styled(SwiperSlide)<{ isActive: boolean }>`
  width: 20rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  user-select: none;
  cursor: default;
  font-family: 'PT Sans', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.6rem;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  color: #42567a;

  h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.14rem;
    color: #3877ee;
    font-weight: 400;
  }

  p {
    color: ${(props) => (props.isActive ? '#42567a' : 'rgba(66, 86, 122, 0.4)')};
  }

  ${media.desktop`
    h2 {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.7rem;
      color: #3877ee;
      font-weight: 600;
    }

    p {
    font-size: 1.25rem;
    line-height: 1.875rem;
    }
  `}
`;

export const Button = styled.button`
  ${media.mobile`
    display: none;
    width: 1.8rem;
    height: 1.8rem;
  `}

  ${media.desktop`
    display: flex;
    width: 2.5rem;
    height: 2.5rem;
  `}
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border: none;
  border-radius: 50%; /* Если нужна круглая кнопка */
  box-shadow: 0px 0px 1rem 0px #3877ee1a;
  cursor: pointer;
  transition: opacity 0.3s ease;

  &:disabled {
    opacity: 0;
    cursor: auto;
  }

  svg {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 0.375rem;
    height: 0.625rem;
  }
`;
