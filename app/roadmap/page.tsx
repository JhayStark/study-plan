import { Nav } from "@/components/Nav"
import { RoadmapView } from "@/components/RoadmapView"

export default function RoadmapPage() {
  return (
    <>
      <Nav />
      <main className="max-w-170 mx-auto px-6 py-8">
        <RoadmapView />
      </main>
    </>
  )
}
