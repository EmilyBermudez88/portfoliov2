import NavigationBar from "../../NavigationBar/NavigationBar";
import Text from "../Text/Text";
import "./Page.scss";

const PageHeader = ({ children }) => {
  return (
    <header className="page__header">
      {children}
      <NavigationBar />
    </header>
  )
}

const PageContent = ({ title, children }) => {
  return (
    <main className="page__content">
      <Text as='h1' size={64} family='questrial' className="page__title">{title}</Text>
      {children}
    </main>
  )
}

const Page = ({ children }) => children

Page.Header = PageHeader
Page.Content = PageContent

export default Page