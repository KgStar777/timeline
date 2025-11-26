import { useTimelineContext } from '@/context/TimelineContext';
import { PositionType } from '@/types/position';
import { ReactNode } from 'react';
import { Point } from './styles';

interface CirlcePointProps {
  index: number;
  position: PositionType;
  activeIndex: number;
  rotation: number;
  onRotate: (index: number) => void;
  children: ReactNode;
}

function CirlcePoint({ index, position, activeIndex, rotation, onRotate }: CirlcePointProps) {
  const { timelinePoints } = useTimelineContext();
  return (
    <Point
      key={index}
      style={{
        top: position.y,
        left: position.x,
      }}
      isActive={index === activeIndex}
      rotation={rotation}
      onClick={() => onRotate(index)}
    >
      <p>
        {index + 1}
        <span>{timelinePoints[index].category}</span>
      </p>
    </Point>
  );
}

export default CirlcePoint;
