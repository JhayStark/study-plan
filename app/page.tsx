import { Nav } from "@/components/Nav"
import { TodayView } from "@/components/TodayView"

export default function TodayPage() {
  return (
    <>
      <Nav />
      <main className="max-w-170 mx-auto px-6 py-8">
        <TodayView />
      </main>
    </>
  )
}
