export default function Dashboard() {
  return (
    <div className="grid gap-6">
      <h2 className="font-heading text-2xl">Welcome back</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-card bg-white shadow-md p-5">
          <h3 className="font-heading text-xl mb-2">Today’s Play Spotlight</h3>
          <p className="text-text/80">Child age-based play suggestion…</p>
        </div>
        <div className="rounded-card bg-white shadow-md p-5">
          <h3 className="font-heading text-xl mb-2">Today’s Parenting Insight</h3>
          <p className="text-text/80">Short insight here…</p>
        </div>
      </div>
    </div>
  )
}
