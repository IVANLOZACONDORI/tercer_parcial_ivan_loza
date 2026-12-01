'use client';
import Icon from './Icon';
export default function BackButton(){return <button className="back" aria-label="Go back" onClick={()=>{if(window.history.length>1) window.history.back(); else window.location.href='/';}}><Icon name="back"/></button>}
