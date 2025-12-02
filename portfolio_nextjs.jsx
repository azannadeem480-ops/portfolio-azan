// Next.js Portfolio Template for Azan Nadeem
// Pages: index.js only (single-page portfolio)

export default function Home() {
  return (
    <div className="font-sans bg-gray-50 text-gray-900">
      <header className="bg-white shadow p-6">
        <h1 className="text-3xl font-bold">Azan Nadeem</h1>
        <p className="text-lg text-gray-600">Operations Manager | Corporate Sales | Transportation Specialist</p>
      </header>

      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-3">About Me</h2>
        <p className="text-gray-700 leading-relaxed">
          Results-driven and highly adaptable professional with strong experience as an Operations Manager, Project Manager,
          Limousine & Taxi Coordinator, and Rental Coordinator. Skilled in managing large-scale transportation operations,
          optimizing fleet performance, coordinating driver teams, and delivering premium services to high-profile clients.
          Adept at using online platforms, improving customer satisfaction, and leading teams with clarity and efficiency.
          Additionally, brings extensive experience in <strong>corporate sales</strong>, securing contracts, negotiating deals,
          and building long-term B2B client relationships.
        </p>
      </section>

      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Work Experience</h2>

        <div className="mb-8">
          <h3 className="text-xl font-semibold">Operations Manager – AutoMak Company</h3>
          <p className="text-gray-600">Jan 2024 – Present</p>
          <ul className="list-disc ml-6 mt-2 text-gray-700">
            <li>Managing a team of over 100 drivers and overseeing resource allocation, vacation planning, and timesheet accuracy.</li>
            <li>Handling all client communication and ensuring professional follow‑up on operational matters.</li>
            <li>Leading corporate sales efforts and expanding service offerings to high‑value clients.</li>
            <li>Ensuring uninterrupted operations by arranging alternatives during breakdowns.</li>
            <li>Promoting strong teamwork, punctuality, and customer‑first culture across the team.</li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold">Limousine, Taxi & Rental Coordinator – Road Echo</h3>
          <p className="text-gray-600">Jan 2023 – Dec 2023</p>
          <ul className="list-disc ml-6 mt-2 text-gray-700">
            <li>Provided transport services to Andorra Compound residents and corporate business clients.</li>
            <li>Coordinated daily bookings using online portals and driver applications.</li>
            <li>Managed taxi and rental fleet operations with high efficiency.</li>
            <li>Developed professional sales capability through direct client engagement and needs assessment.</li>
            <li>Built strong customer relationships and enhanced value‑added service offerings.</li>
          </ul>
        </div>
      </section>

      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-3">Skills</h2>
        <ul className="list-disc ml-6 text-gray-700">
          <li>Leadership & Team Management</li>
          <li>Corporate Sales Development</li>
          <li>Client Relationship & Engagement</li>
          <li>Fleet & Driver Scheduling</li>
          <li>Customer Service Management</li>
          <li>Online Portals for Transportation, Rental & Limousine Services</li>
          <li>MS Office (Excel, Word, Outlook)</li>
        </ul>
      </section>

      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-3">Education</h2>
        <p className="text-gray-700"><strong>Bachelor’s in Computer Science</strong>, Comsats University Islamabad (2016 – 2020)</p>
      </section>

      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-3">Languages</h2>
        <p className="text-gray-700">English, Urdu</p>
      </section>

      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-3">Contact</h2>
        <p className="text-gray-700">Riyadh, Saudi Arabia</p>
        <p className="text-gray-700">Email: azannadeem480@gmail.com</p>
        <p className="text-gray-700">Phone: +966 55 203 4467</p>
      </section>

      <footer className="bg-gray-200 text-center p-4 mt-8 text-gray-700">
        © 2025 Azan Nadeem — Professional Portfolio
      </footer>
    </div>
  );
}
