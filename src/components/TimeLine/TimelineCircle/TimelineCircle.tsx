import CirclePoint from '@/components/TimeLine/TimelineCircle/TimelineCirclePoint/CirclePoint';
import { useTimelineContext } from '@/context/TimelineContext';
import { PositionType } from '@/types/position';
import { TimelineData } from '@/types/timeline';
import { gsap } from 'gsap';
import { useEffect, useRef, useState } from 'react';
import TimelineTitle from '../TimelineTitle/TimelineTitle';
import { CenterDisplay, CircleContainer, Container } from './styles';

const RotatingCircle = ({ points }: { points: TimelineData }) => {
  const [rotation, setRotation] = useState(30);
  const { activeIndex, setActiveIndex } = useTimelineContext();
  const circleRef = useRef<HTMLDivElement>(null);
  const firstYearRef = useRef<HTMLDivElement>(null);
  const lastYearRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const anglePerPoint = 360 / points.length;
    const targetRotation = -activeIndex * anglePerPoint + 30;

    let delta = ((targetRotation - rotation + 540) % 360) - 180;
    let finalRotation = rotation + delta;

    setRotation(finalRotation);

    gsap.to(circleRef.current, {
      rotation: finalRotation,
      duration: 1,
      ease: 'expo.out',
    });

    if (firstYearRef.current && !firstYearRef.current.textContent) {
      firstYearRef.current.textContent = String(points[activeIndex].events[0].year);
    }

    if (lastYearRef.current && !lastYearRef.current.textContent) {
      lastYearRef.current.textContent = String(
        points[activeIndex].events[points[activeIndex].events.length - 1].year,
      );
    }

    gsap.to(firstYearRef.current, {
      textContent: points[activeIndex].events[0].year,
      duration: 1,
      ease: 'power2.out',
      snap: { textContent: 1 },
    });

    gsap.to(lastYearRef.current, {
      textContent: points[activeIndex].events[points[activeIndex].events.length - 1].year,
      duration: 1,
      ease: 'power2.out',
      snap: { textContent: 1 },
    });
  }, [activeIndex]);

  const handleClick = (index: number) => {
    const anglePerPoint = 360 / points.length;
    const newRotation = -index * anglePerPoint + 30;
    let delta = ((newRotation - rotation + 540) % 360) - 180;
    let finalRotation = rotation + delta;
    setRotation(finalRotation);
    setActiveIndex(index);

    gsap.to(circleRef.current, {
      rotation: finalRotation,
      duration: 1,
      ease: 'expo.out',
    });
  };

  const calculatePositions = (count: number, radius = 265): PositionType[] => {
    const angleStep = (2 * Math.PI) / count;
    return Array.from({ length: count }).map((_, i) => {
      const angle = i * angleStep - Math.PI / 2;
      return {
        x: Math.cos(angle) * radius + 265,
        y: Math.sin(angle) * radius + 265,
      };
    });
  };

  const positions = calculatePositions(points.length);

  return (
    <Container>
      <CircleContainer ref={circleRef}>
        {positions.map((position, index) => (
          <CirclePoint
            key={index}
            index={index}
            activeIndex={activeIndex}
            rotation={rotation}
            onRotate={handleClick}
            position={position}
          >
            <p>{index + 1}</p>
          </CirclePoint>
        ))}
      </CircleContainer>
      <CenterDisplay>
        {activeIndex !== null && (
          <>
            <TimelineTitle color={'rgba(56, 119, 238, 1)'} ref={firstYearRef} />
            <TimelineTitle color={'rgba(239, 93, 168, 1)'} ref={lastYearRef} />
          </>
        )}
      </CenterDisplay>
    </Container>
  );
};

const TimelineCircle = () => {
  const { timelinePoints } = useTimelineContext();
  return <RotatingCircle points={timelinePoints} />;
};

export default TimelineCircle;
