import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const ContactList = () => {
  return (
    <ul className="contact-list">
      <li className="item">
        <a href="mailto:" target="_blank">
          <MailIcon />
        </a>
      </li>
      <li className="item">
        <a href="https://" target="_blank">
          <LinkedInIcon />
        </a>
      </li>
      <li className="item">
        <a href="https://" target="_blank">
          <GitHubIcon />
        </a>
      </li>
    </ul>
  );
};

export default ContactList;
