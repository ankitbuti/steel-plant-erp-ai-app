export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Dashboard Cards */}
        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Total Revenue</h3>
          <p className="text-3xl font-bold text-gray-900">$50,000</p>
          <p className="text-green-600 text-sm font-medium flex items-center mt-2">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            +10% from last month
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Total Orders</h3>
          <p className="text-3xl font-bold text-gray-900">150</p>
          <p className="text-blue-600 text-sm font-medium flex items-center mt-2">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            +5% from last month
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Total Customers</h3>
          <p className="text-3xl font-bold text-gray-900">1,200</p>
          <p className="text-purple-600 text-sm font-medium flex items-center mt-2">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            +15% from last month
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Recent Activity</h3>
        <div className="divide-y divide-gray-200">
          <div className="py-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">New order placed</p>
              <p className="text-sm text-gray-500">Order #12345</p>
            </div>
            <span className="text-sm text-gray-500">2 hours ago</span>
          </div>
          <div className="py-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Payment received</p>
              <p className="text-sm text-gray-500">Invoice #67890</p>
            </div>
            <span className="text-sm text-gray-500">5 hours ago</span>
          </div>
          <div className="py-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">New customer registered</p>
              <p className="text-sm text-gray-500">Customer #54321</p>
            </div>
            <span className="text-sm text-gray-500">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  )
} 