import Header from '@/components/Header';
import Circle from '@/components/TimeLine/TimelineCircle/TimelineCircle';
import Slider from '@/components/TimeLine/TimelineSlider/Slider';
import { TimelineProvider } from '@/context/TimelineContext';
import { TimelineData } from '@/types/timeline';
import { TimelineBox } from './styles';

function TimeLine({ data, title }: { data: TimelineData; title: string }) {
  return (
    <>
      <TimelineBox>
        <Header title={title} />
        <TimelineProvider data={data}>
          <Circle />
          <Slider />
        </TimelineProvider>
      </TimelineBox>
    </>
  );
}

export default TimeLine;
