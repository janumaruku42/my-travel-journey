import "./Travel.css"

import Location from "../icons/Location"

export default function TravelEntry() {
  return (
    <div className="Entry-container">
      <span className="Entry-image"></span>
      <div className="Entry-info">
        <div className="Entry-location">
          <Location _color={"#F55A5A"} />
          <p>Japan</p>
          <a href="https://www.google.com/search?q=Mount%20Fuji%2C%20Kitayama%2C%20Fujinomiya%2C%20Shizuoka%20418-0112%2C%20Japan&shndl=40&shdeb=TYPE_PEAK&source=sh%2Fx%2Floc%2Fgeo%2Fm1%2F1&kgs=fbe35cdae829e4bf">View on Google Maps</a>
        </div>
        <h2>Mount Fuji</h2>
        <h5>12 Jan, 2021 - 24 Jan, 2025</h5>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic placeat corporis voluptatem doloremque ipsum expedita, qui, voluptates perspiciatis impedit enim ducimus sint sit.</p>
      </div>
    </div>
  )
}
