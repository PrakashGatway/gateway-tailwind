import Link from "next/link";

export default function LocationAvailability({ cities }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-5 sm:w-[80%] sm:px-0 sm:py-8">
      <div className="min-w-0">
        <div>
          <div>
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-gray-800 inline-block px-1 py-1 rounded-full ">Study Abroad Consultants in</h3>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-1.5 border-b border-white/30 pb-3 sm:gap-3">
              {cities.map((city, index) => (
                <Link
                  key={index}
                  href={`/study-abroad/${city?.slug}`}
                  className={`relative flex max-w-full items-center justify-center rounded-full border border-gray-200 px-2.5 py-1.5 text-xs font-medium capitalize whitespace-nowrap shadow-sm transition-all duration-300 hover:bg-gray-50 hover:text-gray-900 sm:px-3 sm:py-2 sm:text-sm md:text-xs
                 text-gray-700 `}
                >
                  {city?.slug?.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .city-item {
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .city-link {
          font-weight: 500;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.3s ease;
          padding-bottom: 3px;
        }
        
        .city-link:hover {
          color: #dc3545 !important;
          font-weight: 600;
          transform: scale(1.05);
        }
        
        .city-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #dc3545;
          transition: width 0.3s ease;
        }
        
        // .city-link:hover::after {
        //   width: 50%;
        // }
        
        .footer-title {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin-bottom: 1rem;
        }
      `}</style>
    </section>
  )
}
