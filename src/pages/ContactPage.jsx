import Page from '../components/ui/Page/Page';
import Text from '../components/ui/Text/Text';
import Link from '../components/ui/Link/Link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import './ContactPage.scss';

const ContactPage = () => {
  return(
    <Page>
      <Page.Header />
      <Page.Content className="contact">
        <div className="contact__text">
          <Text as="h1" size={60} family="questrial" color="var(--page-header-colour)">
            Thanks for stopping by...
          </Text>
          <Text size={18}>
            If you'd like to chat over a delicious cup of coffee, you can find me
            at any of the links below.
          </Text>
          <div className="contact__icons">
            <Link className="contact__icon" href="https://www.linkedin.com/in/bermudezemily/" external={true} label="open LinkedIn profile in new tab">
              <FontAwesomeIcon  icon={faSquareLinkedin} />
            </Link>
            <Link className="contact__icon" href="https://github.com/EmilyBermudez88" external={true} label="open Github profile in new tab">
              <FontAwesomeIcon icon={faGithub} />
            </Link>
            <Link className="contact__icon" href="mailto:read.emily88@gmail.com" external={true} label="send email to Emily Bermudez">
              <FontAwesomeIcon icon={faEnvelope} />
            </Link>
          </div>
        </div>

      </Page.Content>
    </Page>
  )
}

export default ContactPage;