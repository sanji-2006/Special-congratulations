import { PHOTOS } from '../media.js'
export default function Photo({ name }) {
  return PHOTOS[name] ? <img src={PHOTOS[name]} alt="" loading="lazy" decoding="async" className="photo" /> : null
}
