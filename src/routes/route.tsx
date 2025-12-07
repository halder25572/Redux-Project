import App from "@/App";
import { createBrowserRouter } from "react-router-dom";
import Login from "@/Pages/Login.tsx";
import Tasks from "@/Pages/tasks/tasks";
import Users from "./Users";


const routes = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            {
                index: true,
                element: <Tasks/>
            },
            {
                path: '/users',
                element: <Users/>
            }
        ]
    },
    {
        path: '/login',
        element: <Login/>
    }
]);

export default routes;