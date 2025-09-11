import Page from "../components/ui/Page/Page";
import Text from '../components/ui/Text/Text';
import laptop from '../assets/laptop.png';
import code from "../assets/code.png"
import terminal from "../assets/terminal.png";
import './HomePage.scss';

const HomePage = () => {
  return (
    <Page>
      <Page.Header />
      <Page.Content className="home" colour="var(--purple)">
        <div className="home__headings">
          <Text as="h1" size={72} family="questrial" color="var(--font-dark-colour)">emily bermudez</Text>
          <Text as="h2" size={48} family="questrial"  color="var(--font-light-colour)">web developer</Text>
        </div>
        <div className="home__image">
          <img className="home__image--code" src={code} alt=""/>
          <img className="home__image--laptop" src={laptop} alt=""/>
          <img className="home__image--terminal" src={terminal} alt=""/>
        </div>
      </Page.Content>
    </Page>
  )
}

export default HomePage;