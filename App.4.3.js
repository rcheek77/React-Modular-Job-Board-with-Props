// copy and paste this code into App.js file to test

import React from 'react';
import './App.css'
import { CreateJob } from './components/JobItem';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  
  return (
  <div className="App"> <Header/> <CreateJob runJob="UAT App Scheduled" fiscalYear="2021" />
  <Footer/>
  </div>)
}

export default App;