import { useState } from 'react';

function MoodDisp({ mood }) {
  if (mood === 'happy') {
    return (
      <>
        <p></p>
        <button
          onClick={() =>
            (window.location.href =
              'https://www.youtube.com/watch?v=sLGe9s9q-vY')
          }
        >
          sandhosama irundha namma valkaila rendu naal add aagumam
        </button>
      </>
    );
  }

  if (mood === 'sad') {
    return (
      <>
        <p></p>
        <button
          onClick={() =>
            (window.location.href =
              'https://www.youtube.com/watch?v=RCXzH27eOIA')
          }
        >
          kavalaya irundha namma valkaila rendu naal koranju poirumam
        </button>
      </>
    );
  }

  if (mood === 'angry') {
    return (
      <>
        <p></p>
        <button
          onClick={() =>
            (window.location.href =
              'https://www.youtube.com/watch?v=xiaMg9Xrzyc')
          }
        >
          kovam grathu kuppa mari nga keela potrunga
        </button>
      </>
    );
  }

  return null;
}

function App() {
  const [mood, setMood] = useState('happy');

  return (
    <div className={`app ${mood}`}>
      <h1>choose your mananilai: {mood}</h1>

      <button onClick={() => setMood('happy')}>sandosama irukiya?</button>
      <button onClick={() => setMood('sad')}>kavalaya irukiya?</button>
      <button onClick={() => setMood('angry')}>kova padriya?</button>

      <MoodDisp mood={mood} />
    </div>
  );
}

export default App;
