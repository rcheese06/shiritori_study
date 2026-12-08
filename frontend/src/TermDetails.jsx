import { useEffect, useState } from 'react';
import { searchDictionary } from './services/dictAPI.js';
import KanjiEntry from './dictionaryKanjiEntry.jsx';
import WordEntry from './dictionaryWordEntry.jsx';

export default function TermDetails({ word, type }) {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;
        const endpoint = type === 'vocab'
            ? '/api/dictionary/search'
            : '/api/dictionary/kanji';

        setResults([]);
        setError('');
        setLoading(true);

        searchDictionary(endpoint, word)
            .then((entries) => {
                const exactEntry = entries.find((entry) => (
                    type === 'vocab'
                        ? entry.expression === word
                        : entry.literal === word
                ));
                if (!cancelled) setResults(exactEntry ? [exactEntry] : []);
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Could not load dictionary information.');
                }
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [word, type]);

    if (loading) return <p>Loading dictionary information...</p>;
    if (error) return <p role="alert">{error}</p>;
    if (results.length === 0) return <p>No dictionary information found.</p>;

    return (
        <div className="dict-results">
            {results.map((entry, index) => (
                type === 'vocab' ? (
                    <WordEntry
                        key={`${entry.sequence_id ?? entry.expression}-${index}`}
                        word={entry.expression}
                        reading={entry.reading}
                        senses={entry.senses}
                    />
                ) : (
                    <KanjiEntry
                        key={`${entry.literal}-${index}`}
                        kanji={entry.literal}
                        on={entry.on}
                        kun={entry.kun}
                        stroke={entry.stroke}
                        meanings={entry.meanings}
                    />
                )
            ))}
        </div>
    );
}