import Button from "../components/button"

const TouristInfoCentres = [
  {
    id: 1,
    location: "Guwahati",
    name: "Directorate of Tourism, Govt. of Assam",
    address: "Station Road, Guwahati - 781001, Assam, India",
    phones: ["+913612547102"],
    email: "directorate-tourism@assam.gov.in",
  },
  {
    id: 2,
    location: "Delhi",
    name: "Tourist Information Office, Govt. of Assam",
    address: "B-1, Baba Kharak Singh Marg, Emporia Complex, New Delhi - 110001",
    phones: ["+911123345897"],
    email: null,
  },
  {
    id: 3,
    location: "Kolkata",
    name: "Tourist Information Office, Govt. of Assam",
    address: "Assam Bhawan, Salt Lake, Sector-III, Shankar Road, Kolkata - 106, West Bengal, India",
    phones: [],
    email: null,
  },
  {
    id: 4,
    location: "Guwahati Airport",
    name: "Tourist Information Office",
    address: "Lokapriya G.N.B. International Airport, Borjhar, Guwahati, Assam, India",
    phones: [],
    email: null,
  },
  {
    id: 5,
    location: "Guwahati Railway Station",
    name: "Tourist Information Counter",
    address: "Guwahati Railway Station, Guwahati - 781001",
    phones: [],
    email: null,
  },
  {
    id: 6,
    location: "Siliguri",
    name: "Tourist Information Office, Govt. of Assam",
    address: "Pradhan Nagar, Hill Cart Road, Siliguri - 734403, West Bengal, India",
    phones: [],
    email: null,
  },
  {
    id: 7,
    location: "Red River Tours & Travels",
    name: "A unit of ATDC Ltd.",
    address: "2nd Floor, Asom Paryatan Bhawan, Paltan Bazar, A.K. Azad Road, Rehabari, Guwahati 781008, Assam, India",
    phones: ["+917896060366", "+917896035322", "+917896060722"],
    email: "redrivertravels@gmail.com",
  },
]

export default function ContactUs() {
  function takeToAssamSite() {
    window.open('https://assamtourism.gov.in/Contact-Us.php', '_blank', 'noopener,noreferrer')
  }

  return (
    <footer id="contact" className="full-bleed section-x bg-olive text-cream">
      <div className="page-wrap">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2>Planning your trip?</h2>
            <p className="mt-4">Contact Assam Tourism or visit a tourist information centre.</p>
          </div>
          <Button
            variant="rounded"
            className="max-w-full cursor-pointer border-cream px-4 text-cream hover:bg-cream hover:text-olive motion-safe:active:scale-[0.97] sm:px-8"
            onClick={takeToAssamSite}
          >
            Contact Assam Tourism <span aria-hidden="true">↗</span>
          </Button>
        </div>

        <h3 className="mt-12 mb-6 md:mt-16">Tourist Information Centres</h3>
        <ul className="grid gap-x-8 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
          {TouristInfoCentres.map(({ id, location, name, address, phones, email }) => (
            <li key={id} className="min-w-0 border-t border-cream/35 pt-4">
              <h4 className="text-xl">{location}</h4>
              <address className="mt-2 text-sm leading-6 not-italic">
                <p className="font-medium">{name}</p>
                <p>{address}</p>
                {phones.length > 0 && (
                  <div className="mt-2 overflow-x-auto whitespace-nowrap">
                    {phones.map((phone, index) => (
                      <span key={phone}>
                        {index > 0 && ', '}
                        <a href={`tel:${phone}`} className="underline underline-offset-4">
                          {phone.replace('+91', '+91 ')}
                        </a>
                      </span>
                    ))}
                  </div>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="mt-2 block w-fit wrap-anywhere underline underline-offset-4">
                    {email}
                  </a>
                )}
              </address>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
