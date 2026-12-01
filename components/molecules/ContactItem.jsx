import Icon from '../atoms/Icon';
import Text from '../atoms/Text';
export default function ContactItem({ icon, children, href }) 
{ return <li className="contact-item"><Icon name={icon} />{href ? <a href={href}><Text>{children}</Text></a> : <Text>{children}</Text>}</li> }
