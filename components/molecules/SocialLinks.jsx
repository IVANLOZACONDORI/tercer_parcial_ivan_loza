import SocialLink from "../atoms/SocialLink";

export default function SocialLinks() {
  return (
    <nav className="socials" aria-label="Social media">
      <SocialLink
        name="twitter"
        href="https://twitter.com/"
      />

      <SocialLink
        name="facebook"
        href="https://facebook.com/"
      />

      <SocialLink
        name="instagram"
        href="https://instagram.com/"
      />
    </nav>
  );
}