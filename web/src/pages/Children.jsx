export default function Children() {
  return (
    <div className="grid gap-4">
      <h2 className="font-heading text-2xl">Your Children</h2>
      <div className="rounded-card bg-white shadow-md p-5">
        <label className="block mb-2">Child name</label>
        <input className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Name" />
      </div>
    </div>
  )
}
