const paths = {
 pin: 'M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8zm0 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z',
 clock: 'M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm1 5v6l4 3-1 2-5-4V6z',
 phone: 'M5 2 2 5c-1 8 9 18 17 17l3-3-5-5-3 3c-3-1-6-4-7-7l3-3z',
 twitter: 'M23 5a9 9 0 0 1-3 1 5 5 0 0 0 2-3 10 10 0 0 1-3 1A5 5 0 0 0 10 9 14 14 0 0 1 2 4s-4 9 6 14a10 10 0 0 1-7 2c12 7 22-3 20-13z',
 facebook: 'M14 22v-9h3l1-4h-4V7c0-1 1-2 2-2h2V1h-3c-4 0-6 2-6 6v2H6v4h3v9z'
};
export default function Icon({name,className=''}) {return <svg className={className} viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">{name==='instagram'?<g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor"/></g>:name==='back'?<path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2"/>:<path fillRule="evenodd" d={paths[name]}/>}</svg>}
