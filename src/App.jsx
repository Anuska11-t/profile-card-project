import Header from "./components/Header";
import CardItem from "./components/card/carditem";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Footer />
      <main>
        <CardItem />
        <CardItem />
        <CardItem />
        <CardItem />
      </main>
    </>
  );
}

export default App;
