import Page from "../components/ui/Page/Page";

const HomePage = () => {
  return (
    <Page>
      <Page.Header />
      <Page.Content>
        <p>Hello, my name is</p>
        <h1 style={{ 'font-family': 'Questrial' }}>emily bermudez</h1>
        <h2>and I build things for the web</h2>
      </Page.Content>
    </Page>
  )
}

export default HomePage;