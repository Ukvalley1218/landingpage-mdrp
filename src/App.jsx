import { useState } from 'react'
// import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Book5 from './book_5'
import CheckoutPage from './pages/CheckoutOriginalURL'
import SuccessPage from './pages/SuccessNew'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsAndConditions'
import ReturnPolicy from './pages/ReturnPolicy'
import ShippingPolicy from './pages/ShippingPolicy'
import PaymentPolicy from './pages/PaymentPolicy'
import CookiePolicy from './pages/CookiePolicy'
import RecentPurchasePopup from './RecentPurchasePopup'
import CenterOffPopup from './CenterOffPopup'

function App() {

  return (
    <>
      <Routes>
        {/* Home Page Route */}
        <Route
          path="/books/mdrp"
          element={
          <div>
          <Book5/>
          <RecentPurchasePopup />
          <CenterOffPopup />
          </div>}
        />


    <Route path='/books/mdrp/checkout' element={<CheckoutPage/>}/>
    <Route path='/success' element={<SuccessPage/>}/>
    <Route path='/books/mdrp/privacy-policy' element={<PrivacyPolicy/>}/>
    <Route path='/books/mdrp/terms' element={<TermsAndConditions/>}/>
    <Route path='/books/mdrp/return-policy' element={<ReturnPolicy/>}/>
    <Route path='/books/mdrp/shipping-policy' element={<ShippingPolicy/>}/>
    <Route path='/books/mdrp/payment-policy' element={<ShippingPolicy/>}/>
    <Route path='/books/mdrp/cookie-policy' element={<ShippingPolicy/>}/>
    
       
      </Routes>
    </>
  )
}

export default App
