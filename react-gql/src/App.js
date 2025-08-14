import './App.css';
import { Link } from 'react-router-dom';
import GetBrandsList from './pages/BrandsList';
import {HashRouter, Route, Routes, Switch} from "react-router";
import Collections from './pages/Collections';
import Single from './pages/Single';

function App() {
  return (
    <div className="App">
        <header className="App-header">
        <img src={require('./assets/images/logo.jpg')} alt='Logo' 
                style={{width: 160, height: 32, marginTop:62, marginLeft:120,}} />
         <div className='headerContent'>
                <h1>Browse top quality<span> Guitars </span>online</h1>
                <p>Explore 50k+ latest collections of branded <span>guitars</span>guitars online with VibeStrings.</p>
        </div>
        <img src={require('./assets/images/header_img.png')} alt='Image' />
      </header>
      <main className='mainContent'>
        <div className='allBrands'>
         <h1>Featuring the <span> Best Brands </span></h1>
       <p>Select your preferred brand and explore our exquisite collection.</p>
          <Routes>
            <Route strict exact path='/' Component={GetBrandsList}/>
            <Route strict exact path='/:id' Component={Collections}/>
            <Route strict exact path='/:brandId/:modelId' Component={Single}/>
          </Routes>
        </div>
        <div className='blackContainer'>
          <h1>Why try <span> VibeStrings? </span> </h1>
          <div className='boxContainer' >
          <div className='Box'>
            <img style={{ position: 'absolute', zIndex: '0' }} src={require('./assets/images/Rectangle 135.png')}  alt='Image'></img>
            <img style={{ position: 'relative', zIndex: '1',padding:'21px' }} src={require('./assets/images/category-2.png')}  alt='Image'></img>
            <h2>Smooth Browsing</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div className='Box'>
            <img style={{ position: 'absolute', zIndex: '0' }} src={require('./assets/images/Rectangle 135.png')} alt='Image'></img>
            <img style={{ position: 'relative', zIndex: '1',padding:'21px' }} src={require('./assets/images/empty-wallet-tick.png')} alt='Image'></img>
            <h2>EASY Delivery</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <div className='Box'>
            <img style={{ position: 'absolute', zIndex: '0' }} src={require('./assets/images/Rectangle 135.png')} alt='Image'></img>
            <img style={{ position: 'relative', zIndex: '1',padding:'21px' }} src={require('./assets/images/group.png')} alt='Image'></img>
            <h2>SwiFT PAYMENTS</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>    
          </div>
        </div> 
        <div className='section'>
          <div className='sectionContent'>
            <h2>Browse and buy your <span>favorite guitars</span> with VibeStrings.</h2>
            <div className='sectionbuttons'>
              <button  name='Google Play'> Get it on Google Play</button>
              <button  name='App Store'> Get it on App Store </button>
             </div> 
          </div>
           <div className='sectionImage'>
              <img src={require("./assets/images/Group 5207.png")} alt='Image'></img>
            </div>
        </div>
      <div className='App-footer'>
          <img src={require('./assets/images/logo.jpg')} alt='Logo' 
                style={{width: 160, height: 32, marginTop:62, marginLeft:120,}} />
          <div className='footerContent'>
            <ul>
              <h2>Pages</h2>
              <li><a href='Store'></a>Store</li>  
              <li><a href='Collections'></a>Collections</li>  
              <li><a href='Support'></a>Support</li>
            </ul>

            <ul>
              <h2>Product</h2>
              <li><a href='Terms'></a>Terms</li>
              <li><a href='Privacy Policy'></a>Policy</li>
              <li><a href='Copyright'></a>Copyright</li>
            </ul>
            <ul>
              <h2>Follow Us</h2>
              <li>Facebook<a href='Terms'></a></li>
              <li>Twitter<a href='Terms'></a></li>
              <li>Instagram<a href='Terms'></a></li>
            </ul>
          </div>

      </div>
      </main>
    </div>
  );
}
export default App



