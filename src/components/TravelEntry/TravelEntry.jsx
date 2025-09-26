import "./Travel.css"

import Location from "../icons/Location"

export default function TravelEntry({
  img,
  title,
  country,
  googleMapsLink,
  dates,
  text
}) {
  return (
    <article className="Entry-container">
      <div className="Entry-image">
        <img src={img.src} alt={img.alt} className="image"/>
      </div>
      <div className="Entry-info">
        <div className="Entry-location">
          <Location _color={"#F55A5A"} />
          <p>{country}</p>
          <a href={googleMapsLink}>View on Google Maps</a>
        </div>
        <h2 className="place-name">{title}</h2>
        <h5 className="Entry-date">{dates}</h5>
        <p>{text}</p>
      </div>
    </article>
  )
}
