import { media } from '@/styles/breakpoints';
import { styled } from 'styled-components';

const Title = styled.h1`
  font-family: 'PT Sans', serif, bold;
  font-weight: bold;
  color: #42567a;
  font-size: 1.2rem;
  line-height: 1.42rem;

  ${media.mobile`
    font-size: 1.48rem;
    line-height: 1.62rem;
    width: 10rem;
  `}

  ${media.desktop`
    font-size: 3.625rem;
    line-height: 4.25rem;
    width: 23rem;
    height 7.5rem;
  `}
`;

const TitleWrapper = styled.div`
  position: relative;
  font-weight: bold;
  color: #2c3e50;
  margin-top: 4.2rem;

  ${media.mobile`
    font-size: 1.48rem;
    line-height: 1.62rem;
    margin-left: 1.48rem;
  `}

  ${media.desktop`
    margin-top: 0;
    padding-top: 10.625rem;
    font-size: 3.5rem;
    margin-left: 4.875rem;
    line-height: 4.25rem;

    &::before {
      content: '';
      position: absolute;
      left: -4.875rem;
      top: 50%;
      height: 7.5rem;
      width: 0.5rem;
      background: linear-gradient(to top, rgba(56, 119, 238, 1), rgba(239, 93, 168, 1));
      transform: translateY(-50%);
    }
  `}
`;

export default function Header({ title }: { title: string }) {
  return (
    <TitleWrapper>
      <Title>{title}</Title>
    </TitleWrapper>
  );
}
