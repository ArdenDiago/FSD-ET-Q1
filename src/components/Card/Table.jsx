export default function Table({ data }) {
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              Gender
            </th>
            <th scope="col" className="px-6 py-3">
              Min
            </th>
            <th scope="col" className="px-6 py-3">
              Max
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(data).map(([gender, values]) => (
            <tr
              key={gender}
              className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
            >
              <th
                scope="row"
                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
              >
                {gender}
              </th>
              <td className="px-6 py-4">{values.min}</td>
              <td className="px-6 py-4">{values.max}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
