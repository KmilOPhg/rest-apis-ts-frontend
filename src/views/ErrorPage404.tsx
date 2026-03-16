import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";

export default function ErrorPage() {
    const error = useRouteError();

    if (isRouteErrorResponse(error) && error.status === 404) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
                <div className="bg-white shadow-xl rounded-2xl p-10 max-w-md w-full text-center">

                    <div className="text-6xl mb-4">🔍</div>

                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        Producto no encontrado
                    </h1>

                    <p className="text-gray-500 mb-6">
                        El producto que estás buscando no existe o fue eliminado.
                    </p>

                    <Link
                        to="/"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg transition"
                    >
                        Volver a productos
                    </Link>
                </div>
            </div>
        );
    }

    if (error instanceof Error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
                <div className="bg-white shadow-xl rounded-2xl p-10 max-w-md w-full text-center">

                    <div className="text-6xl mb-4">⚠️</div>

                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        Error inesperado
                    </h1>

                    <p className="text-gray-500 mb-6">{error.message}</p>

                    <div className="flex justify-center gap-3">
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                        >
                            Reintentar
                        </button>

                        <Link
                            to="/"
                            className="border border-gray-300 hover:bg-gray-100 px-4 py-2 rounded-lg transition"
                        >
                            Ir al inicio
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-around bg-gray-100">
            <h1 className="text-xl text-gray-700">Error desconocido</h1>
            <Link
                to="/"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg transition"
            >
                Volver a productos
            </Link>
        </div>
    );
}