import {useState} from 'react';
import './GuildBook.css';
import {type Hero} from '../types/hero'
import {BossTab} from "./BossTab.tsx";

interface GuildBookProps {
    hero: Hero;
    onLogout: () => void;
}


export function GuildBook({hero, onLogout}: GuildBookProps){

    const [activeTab, setActiveTab] = useState('boss')

    return(
        <div className="book-background">
            <div className="book-binding">
                <div className="left-tabs-container">
                    <button className="tabs-left" style={{backgroundColor: '#CD9731'}}>
                        <span className="tabs-span-left">Items</span>
                    </button>
                    <button className="tabs-left" style={{backgroundColor: '#F8E044'}}>
                        <span className="tabs-span-left" style={{letterSpacing: '-12%', fontSize: '28px'}}>Requests</span>
                    </button>
                    <button className="tabs-left" style={{backgroundColor: '#4FE174'}}>
                        <span className="tabs-span-left">Chat</span>
                    </button>
                    <button className="tabs-left" style={{backgroundColor: '#C0D874'}}>
                        <span className="tabs-span-left">Guild</span>
                    </button>
                </div>
                <div className="book-pages" key="mainFrame">
                    {activeTab === 'boss' && <BossTab hero={hero}/>}
                </div>
                <div className="right-tabs-container">
                    <button className="tabs-right" style={{backgroundColor: '#EA8158'}}>
                        <span className="tabs-span-right">Boss</span>
                    </button>
                    <button className="tabs-right" style={{backgroundColor: '#BAEA58'}}>
                        <span className="tabs-span-right">Quest</span>
                    </button>
                    <button className="tabs-right" style={{backgroundColor: '#58EA89'}}>
                        <span className="tabs-span-right">Info</span>
                    </button>
                    <button className="tabs-right" style={{backgroundColor: '#EA585B'}} onClick={onLogout}>
                        <span className="tabs-span-right">Quit</span>
                    </button>
                </div>
            </div>
        </div>
    );
}