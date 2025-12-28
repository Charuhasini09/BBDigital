import Hero from './components/B-main/Hero.jsx';
import Header from './components/Header/Header.jsx';
import './App.css';
import DR from './components/DR/DR.jsx';
import Resident from './components/Resident/Resident.jsx';
import Values from './components/Value/Value.jsx';
import Sub from './components/Sub/Sub.jsx';
import Footer from './components/Footer/Footer.jsx';


function App() {
  return (
    <div className="App" >
      <div>
        <div className="white-gradient" />
        <Header />
        <Hero />
      </div>
      <DR />
      <Resident />
      <Values />
      <Sub />
      <div className="Footer">
        <Footer />
      </div>
    </div>
  );
}

export default App;
