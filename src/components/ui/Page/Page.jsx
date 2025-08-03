import classnames from "classnames";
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

const PageContent = ({ children, colour, className, title }) => {
  return (
    <main className="page__main" style={{ backgroundColor: colour }}>
      { title &&
         <Text as='h1' size={64} family='questrial' className="page__title">{title}</Text>
      }
      <div className={classnames("page__content", className)}>
        {children}
      </div> 
    </main>
  )
}

const Page = ({ children }) => children

Page.Header = PageHeader
Page.Content = PageContent

export default Page