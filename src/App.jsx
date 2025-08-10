import { useEffect, useState } from 'react'
import InputComp from './component/InputComp';

function App() {
  const [frVal, setFrom] = useState(0);
  const [toVal, setTo] = useState(0);
  const [frOptn, setFrOptn] = useState('usd');
  const [toOptn, setToOptn] = useState('inr');
  const [data, setData] = useState({});
  

  // Fetch currency rates for the "from" currency
  function fetchRates(currency) {
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
      .then((res) => res.json())
      .then((t) => {
        setData(t[currency]);
        console.log("api fetched");
        // console.log(data) ;
      })
      // .catch((err) => console.error(err));
  }

  // Fetch when from-currency changes
  useEffect(() => {
    // console.log("inside useeffect fetch");
    
    fetchRates(frOptn);
  }, [frOptn]);

  // Calculate after we have latest data
  useEffect(() => {
    // console.log(data);
    
    if (data && data[toOptn]) {
      // console.log("to Updated");
      
      const ans = (frVal * data[toOptn]).toFixed(2);
      setTo(ans);4      
    }
  }, [data, frVal, toOptn]);

  // Swap function
  function swap() {
    // console.log("Log Pressed");
    
    setFrom(toVal);
    setToOptn(frOptn);
    setFrOptn(toOptn);
  }

  const options = Object.keys(data);

  return (
    <div style={{
      backgroundColor: '#212121',
      height: '100vh',
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        width: '800px',
        height: '550px',
        borderRadius: '15px',
        border: '2px solid white',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
      }}>
        <h1 style={{ color: '#fed700', margin: '20px', fontSize: '50px' }}>Currency Converter</h1>

        <InputComp
          lable="From"
          amount={frVal}
          options={options}
          curOp={frOptn}
          onAmountChange={(val) => setFrom(Number(val))}
          onCurrChange={setFrOptn}
        />

        <button
          onClick={swap}
          style={{
            height: '40px',
            width: '80px',
            backgroundColor: '#212121',
            border: 'none',
            fontSize: '30px',
            borderRadius: '18px'
          }}
        >
          ⇅
        </button>

        <InputComp
          lable="To"
          amount={toVal}
          options={options}
          curOp={toOptn}
          onAmountChange={(val) => setTo(Number(val))}
          onCurrChange={setToOptn}
        />

        <h1 style={{
          marginTop: '10px',
          backgroundColor: '#313131',
          padding: '15px',
          width: '550px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          {frVal} {frOptn.toUpperCase()} = {toVal} {toOptn.toUpperCase()}
        </h1>
      </div>
    </div>
  )
}

export default App;
