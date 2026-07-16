import { useState } from "react"
import { useQuery } from '@tanstack/react-query'
import { currencyConverter } from "./postApi"

const App = () => {

  const [amount, setAmount] = useState(0)
  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("INR")


  const { data: convertedAmount, isLoading, error, refetch } = useQuery({
    queryKey: ["currency"],
    queryFn: () => currencyConverter(fromCurrency, toCurrency, amount),
    enabled: false

  })

  const handelClick = () => {
    if (amount > 0) {
      refetch()
    }
  }

  return (
    <>
      <div className="container">
        <div className="card">
          <h1>Currency Converter</h1>

          <hr />

          <div className="input-group">
            <label>Amount:</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>

          <div className="select-group">
            <div>
              <label>From:</label>
              <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
                {["USD", "INR", "EUR", "AUD", "JPY",].map((currency) => {
                  return <option key={currency} value={currency}>{currency}</option>
                })}
              </select>
            </div>

            <div>
              <label>To:</label>
              <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                {["INR", "USD", "EUR", "AUD", "JPY",].map((currency) => {
                  return <option key={currency} value={currency}>{currency}</option>
                })}
              </select>
            </div>
          </div>

          <button disabled={isLoading || amount <= 0} onClick={handelClick}>{isLoading ? "converting..." : "convert "}</button>

          <hr />
          {convertedAmount && <h3 className="result">{amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}</h3>}


          {error && <p>An Error is Occured {error.message}</p>}
        </div>
      </div>
    </>
  )
}
export default App 