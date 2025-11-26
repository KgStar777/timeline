import { gsap } from 'gsap';
import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import type { Swiper as SwiperType } from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

import TimelineController from '@/components/TimeLine/TimelineController/TimelineController';
import { TimelinePagination } from '@/components/TimeLine/TimelinePagination/TimelinePagination';
import { useTimelineContext } from '@/context/TimelineContext';
import { swiperBreakpoints } from '@/data/swiperBreakpoints';
import {
  Button,
  Container,
  HorizontalLine,
  SliderWrapper,
  StyledSlide,
  StyledSwiper,
  Wrapper,
} from './styles';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Icon = styled.svg<{ $mirrored?: boolean }>`
  ${({ $mirrored }) => $mirrored && 'transform: scaleX(-1);'}
`;

export default function Slider() {
  const swiperRef = useRef<SwiperType>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const { activeIndex, timelinePoints } = useTimelineContext();
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [swiperActiveIndex, setSwiperActiveIndex] = useState(0);

  const handleSlideChange = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
    setSwiperActiveIndex(swiper.activeIndex);
  };

  const handleDotClick = (idx: number) => {
    setSwiperActiveIndex(idx);
    swiperRef.current?.slideTo(idx);
  };

  useEffect(() => {
    if (sliderRef.current) {
      gsap.fromTo(
        sliderRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2, ease: 'power3.out' },
      );
    }
  }, [activeIndex]);

  return (
    <Wrapper>
      <TimelineController />
      <Container>
        <Button disabled={isBeginning} onClick={() => swiperRef.current?.slidePrev()}>
          <Icon $mirrored viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L6 6L1 11" stroke="#3877EE" strokeWidth="2" transform="translate(1,0)" />
          </Icon>
        </Button>
        <SliderWrapper ref={sliderRef}>
          <HorizontalLine />
          <StyledSwiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            breakpoints={swiperBreakpoints}
            shortSwipes={true}
            longSwipesRatio={0.1}
            followFinger={true}
            threshold={5}
            modules={[Navigation, Pagination]}
            pagination={true}
            onSlideChange={handleSlideChange}
          >
            {timelinePoints?.[activeIndex].events.map((item, index) => (
              <StyledSlide key={index} isActive={swiperActiveIndex === index}>
                <h2>{item.year}</h2>
                <p>{item.description}</p>
              </StyledSlide>
            ))}
          </StyledSwiper>
          <TimelinePagination
            totalSlides={timelinePoints?.length - 1}
            activeSlide={swiperActiveIndex}
            onDotClick={handleDotClick}
          />
        </SliderWrapper>
        <Button disabled={isEnd} onClick={() => swiperRef.current?.slideNext()}>
          <Icon viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L6 6L1 11" stroke="#3877EE" strokeWidth="2" transform="translate(1,0)" />
          </Icon>
        </Button>
      </Container>
    </Wrapper>
  );
}
