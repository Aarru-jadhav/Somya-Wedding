import React from 'react';
import Page1 from './Sections/Page1';
import TheCouple from './Sections/TheCouple';
import StarCards from './Sections/StarCards';
import Countdown from './Sections/Countdown';
import Closing from './Sections/Closing';

const App = () => {
  return (
    <div className="min-h-screen w-full bg-[#140306]">
      <Page1 />
      <TheCouple/>
      <StarCards/>
      <Countdown/>
      <Closing/>
    </div>
  );
};

export default App;