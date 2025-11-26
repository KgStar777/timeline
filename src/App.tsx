import React from 'react';

import TimeLine from './components/TimeLine/TimeLine';
import timelineData from './data/timelineData';
import { GlobalStyle } from './styles/global';

const App: React.FC = () => {
  return (
    <>
      <GlobalStyle />
      <TimeLine data={timelineData} title="Исторические даты" />
    </>
  );
};

export default App;
