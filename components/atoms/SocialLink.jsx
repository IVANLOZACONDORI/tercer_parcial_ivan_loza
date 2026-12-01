import Icon from './Icon';
export default function SocialLink({name,href}) {return <a className={'social '+name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon name={name}/></a>}
