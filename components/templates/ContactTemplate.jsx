import ContactHeader from "../organisms/ContactHeader";
import ContactIllustration from "../organisms/ContactIllustration";
import ContactDetails from "../organisms/ContactDetails";

export default function ContactTemplate() {
  return (
    <main className="contact-page">
      <ContactHeader />
      <ContactIllustration />
      <ContactDetails />
    </main>
  );
}