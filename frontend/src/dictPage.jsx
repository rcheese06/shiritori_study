import DictSearch from './dictSearchArea.jsx'
import AddToDecks from './dictEntryAddToDeckButton.jsx';
import './dictPage.css';

export default function DictPage() {
    return (
        <main className="dict-page">
            <header className="page-header">
                <h1>Dictionary</h1>
            </header>        
            {/* search bar and search results */}
            <DictSearch
                renderAction={({ entry, type }) => (
                    <AddToDecks entry={entry} type={type} />
                )}
            />
            {/* add word to deck modal */}
            {/*modalEntry && <AddToDecksModal
            
            />*/}
        </main>
    );
}