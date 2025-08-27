export const Button = ({symbol, click}) => {
  return (
    <div className="button noselect" onClick={() => click(symbol)}>
      {symbol}
    </div>
  )
}