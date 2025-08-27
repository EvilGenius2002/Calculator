export const Display = ({firstNum, secondNum, operation}) => {
  return (
    <div className="display">
      <div>{firstNum}</div>
      <div>{operation}</div>
      <div>{secondNum}</div>
    </div>
  )
}