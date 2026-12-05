import React from 'react';import ReactDOM from 'react-dom/client';import {BrowserRouter} from 'react-router-dom';import App from './App';import {AuthProvider} from './context/AuthContext';import {loadAnalytics} from './lib/firebase';import './index.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><AuthProvider><App/></AuthProvider></BrowserRouter></React.StrictMode>);
if('requestIdleCallback' in window)requestIdleCallback(()=>loadAnalytics());else setTimeout(loadAnalytics,3000);
