import {Link, Form, useActionData, redirect, useLoaderData, type ActionFunctionArgs, type LoaderFunctionArgs} from "react-router-dom";
import ErrorMessage from '../components/ErrorMessage';
import {getProductById, updateProduct} from "../services/ProductService.ts";
import type {Product} from "../types";
import ProductForm from "../components/ProductForm.tsx";

const availabilityOptions = [
    { name: 'Disponible', value: true},
    { name: 'No Disponible', value: false}
]

/* eslint-disable react-refresh/only-export-components */
export async function loader({params}: LoaderFunctionArgs) {
    if (params.id !== undefined) {
        const product = await getProductById(Number(params.id));

        if (!product) {
            throw new Response('', {status: 404, statusText: 'Not Found',});
        }
        return product;
    }
}

/* eslint-disable react-refresh/only-export-components */
export async function action({request, params}: ActionFunctionArgs) {
    const data = Object.fromEntries(await request.formData())
    const id = Number(params.id);

    let error = ''
    if (Object.values(data).includes('')) {
        error = 'Todos los campos son obligatorios'
    }

    if (error.length) {
        return error
    }

    if (id !== undefined) {
        await updateProduct(data, id);
        return redirect('/');
    }
}

export default function EditProduct() {

    const product = useLoaderData() as Product;

    const error = useActionData() as string;

    return (
        <>
            <div className='flex justify-between'>
                <h2 className='text-4xl font-black text-slate-500'>Editar Producto</h2>

                <Link to='/'
                      className='rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500'>
                    Volver a productos
                </Link>
            </div>

            {error && <ErrorMessage children={error}/>}

            <Form className="mt-10" method='POST'>

                <ProductForm product={product} />

                <div className="mb-4">
                    <label className="text-gray-800" htmlFor="availability">Disponibilidad:</label>
                    <select
                        id="availability"
                        className="mt-2 block w-full p-3 bg-gray-50"
                        name="availability"
                        defaultValue={product?.availability.toString()}
                    >
                        {availabilityOptions.map(option => (
                            <option key={option.name} value={option.value.toString()}>{option.name}</option>
                        ))}
                    </select>
                </div>

                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Guardar Cambios"
                />
            </Form>
        </>
    );
};