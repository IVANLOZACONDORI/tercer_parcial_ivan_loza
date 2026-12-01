import ContactItem from '../molecules/ContactItem';
import SocialLinks from '../molecules/SocialLinks';
export default function ContactDetails(){return <section aria-label="Contact details"><ul className="details"><ContactItem icon="pin" href="https://www.google.com/maps/search/?api=1&query=Connaught+Place+Delhi+110001">Connaught Place, Delhi, 110001</ContactItem><ContactItem icon="clock">08-00 to 22-00 , All days of week</ContactItem><ContactItem icon="phone" href="tel:18004208400">1800-420-8400</ContactItem></ul><SocialLinks/></section>}
