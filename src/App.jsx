// src/App.jsx
import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import WebGLBackground from './components/WebGLBackground/WebGLBackground';
import SvgFilters from './components/SvgFilters/SvgFilters';
import HomeView from './views/HomeView';
import './styles/globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Provider store={store}>
      <SvgFilters />
      <WebGLBackground />
      <HomeView />
    </Provider>
  );
}

export default App;
