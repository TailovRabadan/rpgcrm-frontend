import {useState} from 'react';
import './BossTab.css';
import {type Hero} from '../types/hero'

interface BossTabProps{
    hero: Hero;
}

export function BossTab({hero} : BossTabProps){

    return(
        <>
            <div className="book-left-page">
                <div className="page-lines">
                    <div className="left-page-text">
                        <span className="page-title">
                            Current Boss
                        </span>
                        <span className="boss-title">Boss:  Acknowledge the truth about shit</span>
                        <span className="page-description">
                            this is description about boss desctipwenwegnweofm mwoefm m owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfem owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfem owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfem owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfeowemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfewfew  fcvuidvaeybv wefowefm owfmeo
                        </span>
                        <div className="health-and-exp-bars">
                            <div className="health-bar-pink">
                                <div className="health-bar-red"></div>
                                <span className="health-bar-text">75%</span>
                            </div>
                            <div className="exp-bar">
                                <span className="exp-bar-text">1000xp</span>
                            </div>
                        </div>
                        <div className="boss-reward-line">
                            <span className="boss-reward-text">Boss reward:</span>
                            <span className = "boss-reward-amount">5020 gold</span>
                        </div>
                    </div>
                    {Array.from({length: 15}).map((_, index)=> (
                        <div key={index} style={{borderBottom: '2px solid #000000', height: '40px'}}/>
                    ))}
                </div>
            </div>
            <div style={{backgroundColor: 'rgba(0,0,0,0.4)', width:'10px', marginTop: '-40px', marginBottom: '-40px'}}/>
            <div className="book-right-page" >
                <div className="page-lines">
                        <div className="right-page-text">
                            <div className="right-page-title">
                                <span className="right-page-title-text">Top contributors</span>
                            </div>
                            <div className="right-page-leaderboard">
                                <span className="right-page-leaderboard-text">Username1         100% Username2         100% Username3         100% Username4         100% Username5         100% Username6         100% Username7        100% Username8         100% Username9         100% Username10             100% Username11    100% </span>
                            </div>
                            <div className="right-page-contribution">
                                <span className="right-page-contribution-text">Your Contribution</span>
                                <span className="right-page-contribution-text">100%</span>
                            </div>
                        </div>
                    {Array.from({length: 15}).map((_, index)=> (
                        <div key={index} style={{borderBottom: '2px solid #000000', height: '40px'}}/>
                    ))}
                </div>
            </div>
        </>
    );
}