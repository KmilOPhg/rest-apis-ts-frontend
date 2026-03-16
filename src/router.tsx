import { createBrowserRouter } from 'react-router-dom'
import Layout from "./layouts/Layout.tsx";
import Products, {loader as productsLoader, action as updateAvailabilityAction} from "./views/Products.tsx";
import NewProduct, {action as newProductAction} from "./views/NewProduct.tsx";
import EditProduct, {loader as editProductLoader, action as editProductAction} from "./views/EditProduct.tsx";
import {action as deleteProductAction} from "./components/ProductDetail.tsx";
import ErrorPage404 from "./views/ErrorPage404.tsx";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Products />,
                loader: productsLoader,
                action: updateAvailabilityAction
            },
            {
                path: 'productos/nuevo',
                element: <NewProduct />,
                action: newProductAction,
            },
            {
                path: 'productos/:id/editar', //ROA Pattern
                element: <EditProduct />,
                loader: editProductLoader,
                action: editProductAction,
                errorElement: <ErrorPage404 />
            },
            {
                path: 'productos/:id/eliminar',
                action: deleteProductAction
            }
        ]
    }
])