import {DraftProductSchema, type Product, ProductSchema, ProductsSchema} from "../types";
import {safeParse, number, parse, string, transform, pipe, boolean} from "valibot";
import axios from 'axios'

type ProductData = {
    [p: string]: FormDataEntryValue,
}

const API_URL = import.meta.env.VITE_API_URL

export async function addProduct(data: ProductData) {
    try {
        const res = safeParse(DraftProductSchema, {
            name: data.name,
            price: Number(data.price)
        });

        if (res.success) {
            const url = `${API_URL}/api/productos`

            //Pasar el objeto como lo espera la API
            await axios.post(url, {
                name: res.output.name,
                price: res.output.price
            });

        } else {
            new Error('Datos no válidos');
        }

        console.log(res);
    } catch (err) {
        console.error(err);
    }
}

export async function getProducts() {
    try {

        const url = `${API_URL}/api/productos`;
        const {data} = await axios.get(url);

        const res = safeParse(ProductsSchema, data.data);

        if (res.success) {
            return res.output;
        } else {
            new Error('Error al obtener productos');
        }

    } catch (err) {
        console.error(err);
    }
}

export async function getProductById(id: Product['id']) {
    try {
        const url = `${API_URL}/api/productos/${id}`;
        const {data} = await axios.get(url);

        const res = safeParse(ProductSchema, data.data);

        if (res.success) {
            return res.output;
        } else {
            new Error('Error al obtener producto');
        }

    } catch (err) {
        console.error(err);
    }
}

export async function updateProduct(data: ProductData, id: Product['id']) {
    try {
        const NumberSchema = pipe(string(), transform(Number), number());
        const BooleanSchema = pipe(string(), transform((value) => ["true", "1"].includes(value.toLowerCase())), boolean());

        const res = safeParse(ProductSchema, {
            id,
            name: data.name,
            price: parse(NumberSchema, data.price),
            availability: parse(BooleanSchema, data.availability),
        });

        if (res.success) {
            const url = `${API_URL}/api/productos/${id}`;
            await axios.put(url, res.output);
        } else {
            new Error('Error al actualizar producto');
        }

    } catch (err) {
        console.error(err);
    }
}

export async function updateAvailability(id: Product['id']) {
    try {
        const url = `${API_URL}/api/productos/${id}`;
        await axios.patch(url);
    } catch (err) {
        console.error(err);
    }
}

export async function deleteProduct(id: Product['id']) {
    try {
        const url = `${API_URL}/api/productos/${id}`;
        await axios.delete(url);
    } catch (err) {
        console.error(err);
    }
}