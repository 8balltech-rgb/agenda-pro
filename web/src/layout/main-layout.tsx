import { Outlet } from "react-router-dom"

export default function MainLayout() {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar después */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  )
}
