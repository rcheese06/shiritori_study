import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDecks, useCurrentDeck } from './hooks/useDecks';
import { searchDictionary } from './services/dictAPI.js';
import DictSearch from "./dictSearchArea.jsx"
import AddToCurrentDeck from './quizDeckAddToDeckButton.jsx';
import KanjiEntry from './dictionaryKanjiEntry.jsx';
import WordEntry from './dictionaryWordEntry.jsx';
import './studyPage.css';
import './dictPage.css';

export default function EditDeck() {
    const {deck, loading, error } = useCurrentDeck();
    const { deleteWord } = useDecks();
    const [expandedId, setExpandedId] = useState(null);
    const navigate = useNavigate();

    if (loading) return <p>Loading…</p>;
    if (error) return <p>Couldn't load your deck.</p>;
    if (!deck) return <p>Deck not found.</p>;

    const terms = deck.terms;

    function toggleDetails(id) {
        setExpandedId((current) => (current === id ? null : id));
    }

    async function deleteWordFromDeck(word) {
        try{
            await deleteWord(deck.id, word);
            console.log(`deleted ${word} from deck ${deck.id}`);
            //remove frontend entry
            return true;
        } catch (err) {
            return false;
        }
    }

    function onBack() {
        navigate(`/study`);
    }

    return (
        <div className="edit-page">
            {/* top half of page */}
            <button className="icon-button" onClick={onBack}><i className="bi bi-arrow-left"></i></button>
            <div className="edit-header">
                <div className="edit-deck-info">
                    <h3>Deck Name: {deck.name}</h3>
                    <p>{deck.length} {deck.length === 1 ? 'term' : 'terms'} added</p>
                </div>
                <div className="button-pair">
                    {/*<button className="primary-button" type="submit">Save Changes</button>
                    <button className="secondary-button" type="reset">Discard Changes</button>*/}
                </div>
            </div>

            {/* buttom half of page */}
            <div className="edit-contents">
                {/* add new terms */}
                <DictSearch
                    fixedWordType={deck.type}
                    renderAction={({ word }) => (
                        <AddToCurrentDeck word={word} />
                    )}
                />
               
                {/* list of existing terms */}
                <div className="edit-added-terms">
                    <h5>Added Terms</h5>
                    {terms.length === 0 ? (
                        <p>This deck has no terms yet.</p>
                    ) : (
                        <ul>
                        {terms.map((term) => (
                            <li key={term.id}
                                className="term-list-items"
                                onClick={() => toggleDetails(term.id)}
                            >
                            <div className="term-list-header">
                            {term.word}
                            <i className="bi bi-trash3" onClick={async () => await deleteWordFromDeck(term.word)}></i>
                            </div>
                            {expandedId === term.id && (
                                <div onClick={(e) => e.stopPropagation()}>
                                    <DeckTermDetails word={term.word} type={deck.type} />
                                </div>
                            )}
                            </li>
                        ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    )
}

function DeckTermDetails({ word, type }) {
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