import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDecks, useCurrentDeck } from './hooks/useDecks.js';
import './studyPage.css';

export default function QuizDecksSettings() {
    const {deck, loading, error } = useCurrentDeck();
    const navigate = useNavigate();
    const [deckName, setDeckName] = useState(deck.name);
    const [deckSize, setDeckSize] = useState(deck.session_size ?? 20);
    const { editDeck, deleteDeck } = useDecks();

    const checkboxes = [
        { name: 'kanjiToKana', key: 'kanji_to_kana', label: 'Kanji to Kana' },
        { name: 'kanaToKanji', key: 'kana_to_kanji', label: 'Kana to Kanji' },
        { name: 'japaneseToMeaning', key: 'jp_to_meaning', label: 'Japanese to Meaning' },
        { name: 'meaningToJapanese', key: 'meaning_to_jp', label: 'Meaning to Japanese' },
    ];
    const [options, setOptions] = useState(() => settingsToOptions(deck.question_settings));
    useEffect(() => {
        if (deck?.question_settings) {
            setOptions(settingsToOptions(deck.question_settings));
        }
    }, [deck?.question_settings]);

    if (loading) return <p>Loading…</p>;
    if (error) return <p>Couldn't load your deck.</p>;
    if (!deck) return <p>Deck not found.</p>;

    function settingsToOptions(settings = {}) {
        return Object.fromEntries(
            checkboxes.map(({ name, key }) => [name, settings[key] ?? true])
        );
    }

    function handleCheckboxChange(e) {
        const { name, checked } = e.target;
        setOptions(prev => ({ ...prev, [name]: checked }));
    }

    async function removeDeck() {
        try {
            await deleteDeck(deck.id);
            navigate(`/study`);
            console.log(`deleted deck ${deck.id}`);
            return true;
        } catch (err) {
            console.error(`Failed to delete deck: ${err}`);
            return false;
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const questionSettings = Object.fromEntries(
            checkboxes.map(({ name, key }) => [key, Boolean(options[name])])
        );
        if (!Object.values(questionSettings).some(Boolean)) {
            console.log("At least one question type must be enabled");
            return false;
        }
        const changes = { name: deckName, question_settings: questionSettings, session_size: deckSize };

        try {
            await editDeck(deck.id, changes);
            //show some 'changes saved' message to confirm it works 
            return true;
        } catch (err) {
            console.error(`Failed to update deck settings: ${err}`);
            return false;
        }
    }

    function onBack() {
        navigate(`/study`);
    }

    return (
        <div className="settings-page">
            <header className="page-header">
                <h1>Settings</h1>
            </header>
            <form className="deck-settings" method="post" onSubmit={handleSubmit}>
                <div className="deck-settings-buttons">
                    <button className="icon-button" type="button" onClick={onBack}><i className="bi bi-arrow-left"></i></button>
                    <div className="button-pair">
                        <button className="primary-button" type="submit">Save Changes</button>
                        <button className="secondary-button" type="button" onClick={() => removeDeck(deck)}>Delete Deck</button>
                    </div>
                </div>
                <label>
                    Deck Name: 
                    <input 
                        className="settings-input" 
                        name="deckName" 
                        value={deckName}
                        required
                        onChange={e => setDeckName(e.target.value)}
                    />
                </label>
                <label>
                    Deck Session Size: 
                    <input 
                        className="settings-input" 
                        name="deckSize" 
                        value={deckSize} 
                        type="number"
                        min={5}
                        max={200}
                        required
                        onChange={e => setDeckSize(e.target.value)}
                    />
                </label>
                <p>Type a value between 5 and 500</p>
                <hr />

                {checkboxes.map(({ name, label }) => (
                    <label key={name}>
                        {label}:
                        <input
                            type="checkbox"
                            name={name}
                            checked={options[name]}
                            onChange={handleCheckboxChange}
                        />
                    </label>
                ))}

                <hr />
                
                {/*this disables MCQ (TO-DO)*/}
                <label>
                    Type the answer when possible: <input type="checkbox" name="typeTheAnswer" defaultChecked={true} />
                </label>
            </form>
        </div>
    );
}