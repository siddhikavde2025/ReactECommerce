import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import About from './Component/About';
import Home from './Component/Home';
import Contact from './Component/Contact';
import Register from './Component/Register';
import Login from './Component/Login';
import Products from './Component/Products';
import Navbar from './Component/Navbar';
import Error from './Component/Error';
import Productdetails from './Component/Productdetails';
import ThemeProvider from './Context/Themecontext';


const About = React.lazy(()=>import ('./Component/About'))

// const router= createBrowserRouter([
//     {
//      path:'/',
//      element:<Navbar/>
//     },
//     {
//     path:'/home',
//     element:<Home/>
//     },
//     {
//     path:'/about',
//     element:<About/>
//     }
// ])
const router = createBrowserRouter([
    {
       path:'/',
       element:<Navbar/>,
       errorElement: <Error/>, 
       children:[
        {
            index:'/home',// to set default component
            element:<Home />
        },
        {
            path:'/home',
            element:<Home />
        },
        {
            path:'/about',
            element:
            <React.Suspense>
            <About />
            </React.Suspense>
        },
        {
            path:'/contact',
            element:<Contact />
        },
        {
            path:'/login',
            element:<Login />
        },
        {
            path:'/register',
            element:<Register />
        },
        {
            path:'/product',
            element:<Products />
        },
        {
            path:'/productDetails/:pid',
            element:<Productdetails />
        },
        {
            path:'*',
            element:<Register />
        }]
    }
])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ThemeProvider>
     <RouterProvider router = {router}/>
     </ThemeProvider>
);
reportWebVitals();
