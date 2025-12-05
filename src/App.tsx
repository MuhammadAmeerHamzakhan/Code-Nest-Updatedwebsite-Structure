// src/App.tsx
import React from 'react';
import { Switch, Route } from 'react-router-dom';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <>
      <Header />
      <Switch>
        <Route exact path="/" component={Home} />
        {/* Add other routes (About, Services, Portfolio) as needed */}
      </Switch>
      <Footer />
    </>
  );
};

export default App;
