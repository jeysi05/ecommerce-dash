import Image from "next/image";

// Mock Data for the Dashboard
const stats = [
  { label: "Total Revenue", value: "$45,231.89", change: "+20.1%", isPositive: true },
  { label: "Active Users", value: "+2,350", change: "+180.1%", isPositive: true },
  { label: "Sales", value: "+12,234", change: "+19%", isPositive: true },
  { label: "Bounce Rate", value: "2.4%", change: "-1.2%", isPositive: false }, // Negative is good for bounce rate, but let's keep logic simple
];

const recentOrders = [
  { id: "#3210", product: "MacBook Pro 14", customer: "John Doe", date: "Oct 25, 2023", status: "Shipped", amount: "$1,999" },
  { id: "#3209", product: "Iphone 15 Pro", customer: "Jane Smith", date: "Oct 24, 2023", status: "Processing", amount: "$999" },
  { id: "#3208", product: "Sony WH-1000XM5", customer: "Bob Johnson", date: "Oct 24, 2023", status: "Delivered", amount: "$349" },
  { id: "#3207", product: "Keychron Q1", customer: "Alice Brown", date: "Oct 23, 2023", status: "Shipped", amount: "$180" },
  { id: "#3206", product: "Logitech MX Master", customer: "Charlie Day", date: "Oct 22, 2023", status: "Cancelled", amount: "$99" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:block">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600">NEXUS.</h1>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          <a href="#" className="block px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium">Dashboard</a>
          <a href="#" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition">Orders</a>
          <a href="#" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition">Customers</a>
          <a href="#" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition">Analytics</a>
          <a href="#" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium transition">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
            <p className="text-gray-500">Welcome back, John! Here is what's happening today.</p>
          </div>
          <div className="flex gap-4">
             <button className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50">Download Report</button>
             <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md hover:bg-blue-700">Add Product</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-medium text-gray-500 mb-1">{stat.label}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${stat.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Recent Orders</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-gray-900 font-medium">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-blue-600">{order.id}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{order.product}</td>
                    <td className="px-6 py-4">{order.customer}</td>
                    <td className="px-6 py-4">{order.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 
                          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' : 
                          order.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-gray-900">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}