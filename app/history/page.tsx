import { Nav } from "@/components/Nav"
import { HistoryView } from "@/components/HistoryView"

export default function HistoryPage() {
  return (
    <>
      <Nav />
      <main className="max-w-170 mx-auto px-6 py-8">
        <HistoryView />
      </main>
    </>
  )
}
