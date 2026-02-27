import Layout from "../components/Layout";

function Dashboard() {
  return (
    <Layout>
      <div className="bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-bold text-gray-700">
          Dashboard
        </h1>
        <p className="mt-4 text-gray-500">
          Bem-vinda ao sistema de gestão 🚀
        </p>
      </div>
    </Layout>
  );
}

export default Dashboard;