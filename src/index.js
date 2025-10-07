import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import reportWebVitals from './reportWebVitals';
import Reactmemo from './usememoex1/Reactmemo';
import ParentComp from './reactmemoex1/ParentComp';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
  <ParentComp />
  {/* <Reactmemo /> */}
  </>

);


reportWebVitals();
