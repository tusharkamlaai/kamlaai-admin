import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'


export default function DashboardLayout({ children }) {
  return (
    <div className="h-screen bg-gray-100 overflow-hidden">
      <div className="flex h-full">
        {/* Sidebar - fixed width */}
        <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
          <Sidebar />
        </div>
        
        {/* Main content - offset for sidebar */}
        <div className="flex-1 flex flex-col overflow-hidden md:ml-64">
          {/* Navbar */}
          <Navbar />
          
          {/* Content area with proper spacing */}
          <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}