import { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface AppLayoutProps {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4 hidden md:block">
        <h2 className="text-xl font-bold mb-4">AI ERP</h2>
        <nav>
          <ul className="space-y-2">
            <li>
              <Link href="/dashboard" className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/accounts" className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors">
                Accounts
              </Link>
            </li>
            <li>
              <Link href="/vendors" className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors">
                Vendors
              </Link>
            </li>
            <li>
              <Link href="/customers" className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors">
                Customers
              </Link>
            </li>
            <li>
              <Link href="/settings" className="block py-2 px-4 rounded hover:bg-gray-700 transition-colors">
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">User Name</span>
              <button className="bg-gray-200 p-2 rounded-full hover:bg-gray-300 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
} 