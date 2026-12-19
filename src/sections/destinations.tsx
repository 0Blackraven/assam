import { preload } from 'react-dom'
import {
  destinationFollowUp,
  destinationMonthline,
  destinationSecondaryline,
  destinationTagline,
} from '../texts'

const months = [
  { month: "january", url: "https://assamtourism.gov.in/january.php" },
  { month: "february", url: "https://assamtourism.gov.in/february.php" },
  { month: "march", url: "https://assamtourism.gov.in/march.php" },
  { month: "april", url: "https://assamtourism.gov.in/april.php" },
  { month: "may", url: "https://assamtourism.gov.in/may.php" },
  { month: "june", url: "https://assamtourism.gov.in/june.php" },
  { month: "july", url: "https://assamtourism.gov.in/july.php" },
  { month: "august", url: "https://assamtourism.gov.in/august.php" },
  { month: "september", url: "https://assamtourism.gov.in/september.php" },
  { month: "october", url: "https://assamtourism.gov.in/october.php" },
  { month: "november", url: "https://assamtourism.gov.in/november.php" },
  { month: "december", url: "https://assamtourism.gov.in/december.php" },
];

const assamDestinations = [
  {
    id: 1,
    title: "Into the Wild",
    place: "manas",
    image: "/destination/manas.webp",
    guideUrl: "https://www.manasnationalparkonline.in/how-to-reach.php",
  },
  {
    id: 2,
    title: "The Sound of Metal",
    place: "sarthebari",
    image: "/destination/sarthebari.webp",
    guideUrl: "https://www.indianetzone.com/sarthebari",
  },
  {
    id: 3,
    title: "Threads of Gold",
    place: "sualkuchi",
    image: "/destination/sualkuchi.webp",
    guideUrl: "https://www.rome2rio.com/s/Assam/Sualkuchi",
  },
  {
    id: 4,
    title: "Crossing History",
    place: "saraighat",
    image: "/destination/saraighat.webp",
    guideUrl: "https://assaminfo.com/general-knowledge-assam/which-is-the-shortest-bridge-on-the-brahmaputra-river",
  },
  {
    id: 5,
    title: "The Sacred Hill",
    place: "kamakhya",
    image: "/destination/kamakhya.webp",
    guideUrl: "https://kamakhya.org/how-to-reach/",
  },
  {
    id: 6,
    title: "A Taste of Assam",
    place: "guwahati",
    image: "/collage/culinary.webp",
    guideUrl: "https://www.waytoindia.com/travel-guide/assam/guwahati",
  },
  {
    id: 7,
    title: "The Voice of Assam",
    place: "sonapur",
    image: "/destination/sonapur.webp",
    guideUrl: "https://www.assaminfo.com/tourist-places/zubeen-khetra-sonapur",
  },
  {
    id: 8,
    title: "A Towering Faith",
    place: "nagaon",
    image: "/destination/nagaon.webp",
    guideUrl: "https://www.tourmyindia.com/states/assam/how-to-reach-nagaon.html",
  },
  {
    id: 9,
    title: "A Tale of Eternal Love",
    place: "tezpur",
    image: "/destination/tezpur.webp",
    guideUrl: "https://www.assaminfo.com/tourist-places/bhairabi-temple-tezpur-history-timings-how-to-reach-best-time-to-visit",
  },
  {
    id: 10,
    title: "Meet the One-Horned",
    place: "kaziranga",
    image: "/collage/park.webp",
    guideUrl: "https://www.thestupidbear.com/travel-guide-to-kaziranga-national-park-assam/",
  },
  {
    id: 11,
    title: "From Leaf to Cup",
    place: "jorhat",
    image: "/destination/jorhat.webp",
    guideUrl: "https://www.esikkimtourism.in/how-to-reach-jorhat-assam-by-air-train-and-road/",
  },
  {
    id: 12,
    title: "Behind the Masks",
    place: "majuli",
    image: "/collage/majuli.jpg",
    guideUrl: "https://thirdeyetraveller.com/jorhat-majuli-island-2018-ferry-times-prices/",
  },
  {
    id: 13,
    title: "An Empire's Legacy",
    place: "sivasagar",
    image: "/collage/rangGhar.webp",
    guideUrl: "https://www.esikkimtourism.in/how-to-reach-sivasagar-by-air-train-and-road/",
  },
  {
    id: 14,
    title: "The Royal Resting Grounds",
    place: "charaideo",
    image: "/destination/charaideo.webp",
    guideUrl: "https://travellingslacker.com/charaideo-maidams-hobbiton-on-the-hilltop/",
  },
  {
    id: 15,
    title: "Across the Brahmaputra",
    place: "bogibeel",
    image: "/destination/bogibeel.webp",
    guideUrl: "https://assaminfo.com/general-knowledge-assam/which-is-the-shortest-bridge-on-the-brahmaputra-river",
  },
  {
    id: 16,
    title: "The Story of Black Gold",
    place: "digboi",
    image: "/destination/digboi.jpg",
    guideUrl: "https://www.tripcrafters.com/travel/how-to-reach-digboi",
  },
];

function TravelCalendar() {
  const currentMonth = new Date().getMonth()

  return (
    <aside
      aria-labelledby="calendar-heading"
      className="relative mt-2 rounded-2xl border border-olive/30 bg-cream lg:sticky lg:top-24"
    >
      <div aria-hidden="true" className="absolute -top-2 inset-x-0 flex justify-around">
        <span className="h-6 w-2 rounded-full bg-sand ring-2 ring-forest" />
        <span className="h-6 w-2 rounded-full bg-sand ring-2 ring-forest" />
      </div>
      <div className="rounded-t-2xl bg-olive px-4 pt-8 pb-6 text-center text-cream">
        <h3 id="calendar-heading" className="m-0 text-2xl">{destinationMonthline}</h3>
        <p className="mt-2 text-balance text-sm">{destinationFollowUp}</p>
      </div>
      <ul className="grid grid-cols-3 gap-px overflow-hidden rounded-b-2xl bg-olive/20">
        {months.map(({ month, url }, index) => (
          <li key={month} className="bg-cream">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={month + ' travel guide'}
              aria-current={index === currentMonth ? 'date' : undefined}
              className="group grid min-h-16 place-items-center font-semibold capitalize
                hover:bg-olive/10 focus-visible:-outline-offset-4"
            >
              <span className={index === currentMonth
                ? 'grid size-12 place-items-center rounded-full border border-olive bg-transparent text-forest'
                : 'group-hover:underline group-hover:underline-offset-4'}
              >
                {month.slice(0, 3)}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default function Destinations() {
  for (const { image } of assamDestinations) {
    if (image.startsWith('/destination/')) {
      preload(image, { as: 'image', fetchPriority: 'low' })
    }
  }

  return (
    <section id="destinations" className="page-wrap" aria-labelledby="destination-heading">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
        <div>
          <h2 id="destination-heading" className="text-olive">{destinationTagline}</h2>
          <p className="mt-2 lg:text-lg">{destinationSecondaryline}</p>

          <ol className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {assamDestinations.map(({ id, title, place, image, guideUrl }) => (
              <li
                key={id}
                className="relative min-w-0 after:absolute after:top-4 after:left-0 after:-right-6
                  after:hidden after:border-t-2 after:border-dashed after:border-sand
                  sm:odd:after:block xl:[&:nth-child(4n+2)]:after:block"
              >
                <a href={guideUrl} target="_blank" rel="noopener noreferrer" className="group relative z-10 block">
                  <span className="grid size-8 place-items-center rounded-full bg-olive text-sm font-bold text-cream group-hover:bg-forest">
                    {String(id).padStart(2, '0')}
                  </span>
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="mt-4 aspect-4/3 w-full rounded-2xl object-cover"
                  />
                  <span className="mt-4 flex items-baseline justify-between gap-2 text-xl font-display">
                    <span className="capitalize underline-offset-4 group-hover:underline">{place}</span>
                    <span aria-hidden="true" className="text-olive">↗</span>
                  </span>
                  <span className="mt-1 block">{title}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
        <TravelCalendar />
      </div>
    </section>
  )
}
