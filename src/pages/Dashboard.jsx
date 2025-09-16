import Layout from "../components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Bienvenido al sistema</h2>
      <p className="text-gray-700">
        Aquí puedes gestionar productos, ventas y usuarios.
      </p>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 m-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Productos</h2>
          <p className="text-gray-600">Gestiona el inventario y stock.</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Ventas</h2>
          <p className="text-gray-600">
            Registra y consulta ventas realizadas.
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Usuarios</h2>
          <p className="text-gray-600">Administra roles y accesos.</p>
        </div>
      </section>

    </Layout>

    // <div className="min-h-screen bg-gray-100 p-6">
    //     <header className="mb-6">
    //         <h1 className="text-3xl font-bold text-gray-800">Panel Principal</h1>
    //         <p className="text-gray-600">Bienvenido al sistema de CYEV</p>
    //     </header>
    // </div>
  );
}
