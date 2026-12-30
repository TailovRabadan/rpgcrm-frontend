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
                        <span className="page-description">
                                    Boss Title \n desctipwenwegnweofm mwoefm m owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfem owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfem owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfem owemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfeowemfoewmf fwefwefwefw efew fwe fwe fewf ef wef ewfewfew  fcvuidvaeybv wefowefm owfmeo
                                </span>
                    </div>
                    {Array.from({length: 15}).map((_, index)=> (
                        <div key={index} style={{borderBottom: '2px solid #000000', height: '40px'}}/>
                    ))}
                </div>
            </div>
            <div style={{backgroundColor: 'rgba(0,0,0,0.4)', width:'10px', marginTop: '-40px', marginBottom: '-40px'}}/>
            <div className="book-right-page">
                <div className="page-lines">
                    {Array.from({length: 15}).map((_, index)=> (
                        <div key={index} style={{borderBottom: '2px solid #000000', height: '40px'}}/>
                    ))}
                </div>
            </div>
        </>
    );
}