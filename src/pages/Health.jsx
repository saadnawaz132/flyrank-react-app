import { useEffect, useState } from "react";

function Health() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((response) => response.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] px-8 py-20 text-white">
      <h1 className="text-4xl font-bold">Health Check</h1>

      <p className="mt-4 text-gray-400">
        MovieVault health check is running.
      </p>

      {loading ? (
        <p className="mt-8 text-gray-400">Checking application health...</p>
      ) : data ? (
        <div className="mt-8 rounded-xl bg-slate-900 p-6">
          <p className="text-green-400">● Application is healthy</p>

          <div className="mt-4">
            <p className="text-gray-400">Fetched data:</p>
            <p className="mt-2 text-lg font-semibold">{data.title}</p>
            <p className="mt-1 text-sm text-gray-500">
              API response ID: {data.id}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-xl bg-slate-900 p-6">
          <p className="text-red-400">● Health check failed</p>
        </div>
      )}
    </div>
  );
}

export default Health;