export const HistoryElement = ({el, click}) => {
    return (
        <div className="history-element" onClick={() => click(el.final)}>{el.first}{el.oper}{el.second}={el.final}</div>
    )
}