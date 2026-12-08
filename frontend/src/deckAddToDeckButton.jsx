import { useState } from 'react';
import { useDecks, useCurrentDeck } from './hooks/useDecks.js';
import './dictPage.css';

export default function AddToCurrentDeck({ word, reading, reading_type, meaning }) {
    const { deck, loading, error } = useCurrentDeck();
    const { addWord } = useDecks();
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState('');

    const isAdded = deck?.terms?.some((term) => term.word === word) ?? false;

    async function addWordToDeck() {
        try{
            await addWord(deck.id, {word, reading, reading_type, meaning});
            console.log(`added ${word} to deck ${deck.id}`);
        } catch (err) {
            setSaveError(err instanceof Error ? err.message : 'Could not add the term to this deck.');
        }
    }

    return (
        <div className="add-to-deck">
            <button
                type="button"
                className="add-words-button primary-button"
                disabled={loading || Boolean(error) || !deck || isAdded || isSaving}
                onClick={async () => {
                    setSaveError('');
                    setIsSaving(true);
                    await addWordToDeck();
                    setIsSaving(false);
                }}
            >
                {isAdded ? '✓' : '+'}
            </button>
            {(error || saveError) && (
                <p role="alert">{saveError || "Couldn't load the current deck."}</p>
            )}
        </div>
    )
}