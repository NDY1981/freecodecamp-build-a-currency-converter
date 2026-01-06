const { useState, useMemo } = React;

export function CurrencyConverter() {
  const [startAmount, setStartAmount] = useState(1);
  const [startCurrency, setStartCurrency] = useState("USD");
  const [targetCurrency, setTargetCurrency] = useState("EUR");

  const goodMapping = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 156.7,
  };

  const startAmountInStartCurrency = useMemo(() => {
    return startAmount / goodMapping[startCurrency];
  }, [startAmount, startCurrency]);

  const convertedAmount =
    startAmountInStartCurrency * goodMapping[targetCurrency];

  return (
    <div id="currencyConverter">
      <h1>Currency Converter</h1>
      <form>
        <h2>
          {startCurrency} to {targetCurrency} Conversion
        </h2>
        <label htmlFor="startAmount">Amount:</label>
        <input
          id="startAmount"
          type="number"
          min="0"
          step=".01"
          value={startAmount}
          onChange={(e) => setStartAmount(Number(e.target.value))}
        />
        <label htmlFor="startCurrency">Start Currency:</label>
        <select
          id="startCurrency"
          onChange={(e) => setStartCurrency(e.target.value)}
        >
          <option value="USD" selected>
            USD
          </option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
        </select>
        <label htmlFor="targetCurrency">Target Currency:</label>
        <select
          id="targetCurrency"
          onChange={(e) => setTargetCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="EUR" selected>
            EUR
          </option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
        </select>
      </form>
      <p>
        Converted Amount: {convertedAmount.toFixed(2)} {targetCurrency}
      </p>
    </div>
  );
}