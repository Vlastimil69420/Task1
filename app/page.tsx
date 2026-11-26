import Image from 'next/image'

export default function Home() {
  return (
    <section className="page">
      <p className="eyebrow"></p>
      <h1>Home</h1>

      <p className="description"></p>

      <div className="card">
        <h2>Welcome!</h2>
        <p>Welcome to the app.</p>

        {/* Local image from the public folder */}
        <Image
          src="/tux.png"
          width={200}
          height={200}
          alt="Tux the penguin"
        />

        {/* Image served from the Bunny CDN */}
        <Image
          src="https://b00176858.b-cdn.net/beastie.png"
          width={200}
          height={200}
          alt="Beastie from the CDN"
        />
      </div>
    </section>
  );
}
