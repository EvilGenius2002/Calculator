import { HistoryElement } from "./History-Element"

export const History = ({elements, upload, clearHistory}) => {
    return (
        <div className="history-box">
            <h2>History</h2>
            <button onClick={clearHistory}>Clear History</button>
            {elements.map((el, index) => (
                <HistoryElement key={index} el={el} click={upload} />
            ))}
        </div>
    )
}