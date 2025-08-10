

function InputComp({
  lable,
  amount,
  options = [],
  curOp,
  onAmountChange,
  onCurrChange
}) {
  return (
    <div style={{
      height:'120px',
      width:'550px',
      borderRadius:'10px',
      backgroundColor:'#313131',
      // border:'5px solid white'
      margin :'8px',
      display:'flex',
      justifyContent:'space-between',
      padding:'30px'
    }}>
      <div>
        <h4 style={{marginBottom:'8px', fontSize:'20px', marginLeft:'12px'}}>{lable}</h4>
        <input 
        value={amount}
        onChange={(e)=>{onAmountChange(e.target.value)}}
        // type='number' 
        style={{ 
          height:'35px',
          width:'250px',
          backgroundColor: '#232323',
          border: 'none', 
          outline: 'none',
          borderRadius:'15px',
          paddingLeft:'15px'

        }}>
        </input>
      </div>
      <div>
        <h4 style={{marginBottom:'8px',fontSize:'20px', marginRight:'12px'}}>Currency Type</h4>
        <select 
          value={curOp}
          onChange={(e)=>{onCurrChange(e.target.value)}}
          style={{
          fontSize:'18px',
          width:'80px',
          height:'35px',
          backgroundColor: '#313131' ,
          borderRadius:'15px',
          outline: 'none',
          border: 'none', 
          padding:'0px 10px 0px 10px'
        }}>

          
        {options.map((currency) => (
            <option key={currency} value={currency}
            >
            {currency}
            </option>
        ))}
      
        </select>
      </div>
    </div>
  )
}

export default InputComp
