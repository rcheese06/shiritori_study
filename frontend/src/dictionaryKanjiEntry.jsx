import './dictPage.css';

export default function KanjiEntry({ kanji, on = [], kun = [], stroke, meanings = [], renderAction }) {
    const meaning = meanings.find((item) => item.trim())?.trim() ?? '';
    const readings = [
        ...on.map((reading) => ({ reading, reading_type: 'on' })),
        ...kun.map((reading) => ({ reading, reading_type: 'kun' })),
    ];

    return (
        <div className="dict-entry">
            <div className="dict-heading">
                <div className="dict-word-heading">
                    <h3 className="dict-word">{kanji}</h3>
                    <div>
                        <p className="dict-reading">Onyomi: {on?.length ? on.join(', ') : 'None'}</p>
                        <p className="dict-reading">Kunyomi: {kun?.length ? kun.join(', '): 'None'}</p>
                        <p className="dict-reading">Strokes: {stroke}</p>
                    </div>
                </div>
                {renderAction?.({
                    entry: { word: kanji, reading: readings, meaning },
                    type: 'kanji',
                })}
            </div>
            
            
            
            <ol className="dict-sense">
                {meanings.map((meaning, i) => (
                    <li key={i}>{meaning}</li>
                ))}
            </ol>
        </div>
    );
}