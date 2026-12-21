import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "../pages/HomePage";
import NotFound from "../pages/NotFoundPage";
import PageLayout from "../layouts/PageLayout";
import RegisterPage from "../pages/RegistrationPage";

const router = createBrowserRouter([
    {
        path: '/',
        element: <PageLayout />,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: 'register',
                element: <RegisterPage />
            }
        ]
    },
    {
        path: '*',
        element: <NotFound />
    }
])

export function AppRouter() {
    return <RouterProvider router={router}/>
}