export default function StrategyRoom() {
  return (
    <div className="grid gap-4">
      <h2 className="font-heading text-2xl">Your Strategy Room</h2>
      <p className="text-text/80">Write goals, think through problems, and track progress.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-card bg-white shadow-md p-5">
          <h3 className="font-heading text-xl mb-2">Goals</h3>
          <button className="rounded-button bg-primary text-white px-4 py-2">Add goal</button>
        </div>
        <div className="rounded-card bg-white shadow-md p-5">
          <h3 className="font-heading text-xl mb-2">Problem Think-through</h3>
          <button className="rounded-button border border-primary text-primary px-4 py-2">New entry</button>
        </div>
      </div>
    </div>
  )
}
