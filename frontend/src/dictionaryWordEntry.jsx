import './dictPage.css';

export default function WordEntry({ word, reading, senses = [], renderAction }) {
    const meaning = senses
        .flatMap((sense) => sense.glosses ?? [])
        .map((gloss) => gloss.trim())
        .find(Boolean) ?? '';

    return (
        <div className="dict-entry">
            <div className="dict-heading">
                <div className="dict-word-heading">
                    <h4 className="dict-word">{word}</h4>
                    <p className="dict-reading">{reading?.length ? reading: 'None'}</p>
                </div>
                {renderAction?.({
                    entry: { word, reading, reading_type: 'kana', meaning },
                    type: 'vocab',
                })}
            </div>
            
            <ol className="dict-sense">
                {senses.map((sense, i) => (
                    <li key={i} >
                        {sense.glosses.join("; ")}

                        {sense.examples?.length > 0 && (
                            <ul className="dict-examples">
                                {sense.examples.map((ex, j) => (
                                    <li key={j} className="dict-example">
                                        <span lang="ja">{ex.a}</span>
                                        <br />
                                        <span>{ex.b}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                    </li>
                ))}
            </ol>
        </div>
    );
}