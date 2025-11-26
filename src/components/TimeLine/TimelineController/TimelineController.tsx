import styled from 'styled-components';

import { useTimelineContext } from '@/context/TimelineContext';
import { Button, ButtonContainer, Container, Text } from './styles';

const Icon = styled.svg<{ $mirrored?: boolean }>`
  ${({ $mirrored }) => $mirrored && 'transform: scaleX(-1);'}
`;

function TimelineController() {
  const { activeIndex, setActiveIndex, timelinePoints } = useTimelineContext();

  const handlePrev = () => {
    setActiveIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => Math.min(prevIndex + 1, timelinePoints.length - 1));
  };

  return (
    <Container>
      <Text>
        0{activeIndex + 1}/0{timelinePoints.length}
      </Text>
      <ButtonContainer>
        <Button onClick={() => handlePrev()} disabled={activeIndex === 0}>
          <Icon $mirrored viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M1 1L6 6L1 11"
              stroke="rgba(66, 86, 122, 1)"
              strokeWidth="2"
              transform="translate(1,0)"
            />
          </Icon>
        </Button>
        <Button onClick={() => handleNext()} disabled={activeIndex === timelinePoints.length - 1}>
          <Icon viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M1 1L6 6L1 11"
              stroke="rgba(66, 86, 122, 1)"
              strokeWidth="2"
              transform="translate(1,0)"
            />
          </Icon>
        </Button>
      </ButtonContainer>
    </Container>
  );
}

export default TimelineController;
