import { createBrowserRouter } from "react-router";
import Mainlayout from "../Layout/Mainlayout";
import Home from "../pages/Home";
import Services from "../pages/Services";
import MyServices from "../pages/MyServices";
import MyBooking from "../pages/MyBooking";
import AddServices from "../pages/AddServices";
import Authlayout from "../Layout/Authlayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
export const router=createBrowserRouter([
    {
        path:"/",
        element:<Mainlayout></Mainlayout>,
        children:[
            {
                index:true,
                element:<Home></Home>
            },
            {
                path:"services",
                element:<Services></Services>
            },
            {
                path:"My-service",
                element:<MyServices></MyServices>
            },
            {
                path:"My-bookings",
                element:<MyBooking></MyBooking>
            },
            {
                path:"Add-services",
                element:<AddServices></AddServices>
            }
        ]
    },
    {
        path:'auth',
        element:<Authlayout></Authlayout>,
        children:[
            {
                path:'login',
                element:<Login></Login>
            },
            {
                path:"register",
                element:<Register></Register>
            }
        ]
    }
])