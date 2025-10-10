export default function Articles() {
  return (
    <div className="grid gap-4">
      <h2 className="font-heading text-2xl">Articles for you</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <article className="rounded-card bg-white shadow-md p-5">
          <h3 className="font-heading text-xl">Article 1 Name</h3>
          <p className="text-text/80">Teaser text…</p>
        </article>
        <article className="rounded-card bg-white shadow-md p-5">
          <h3 className="font-heading text-xl">Article 2 Name</h3>
          <p className="text-text/80">Teaser text…</p>
        </article>
      </div>
    </div>
  )
}
