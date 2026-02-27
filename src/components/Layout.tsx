import { ReactNode } from "react"

type LayoutProps = {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-xl font-bold">Agenda React</h1>
      </header>

      <main className="p-4 max-w-5xl mx-auto">{children}</main>

      <footer className="bg-gray-200 text-center p-4 mt-8">
        &copy; {new Date().getFullYear()} Agenda React
      </footer>
    </div>
  )
}