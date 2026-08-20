import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RivrFluidAssetStreams from './pages/RivrFluidAssetStreams';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<RivrFluidAssetStreams />} />
<Route path='/rivr-fluid-asset-streams' element={<RivrFluidAssetStreams />} />
        <Route path="*" element={<RivrFluidAssetStreams />} />
      </Routes>
    </BrowserRouter>
  );
}
