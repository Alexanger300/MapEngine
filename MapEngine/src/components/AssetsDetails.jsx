import { Link, useParams } from 'react-router-dom'
import assets from './assetsData'

export default function AssetsDetails() {
  const { assetId } = useParams()
  const asset = assets.find((item) => item.id === assetId)

  if (!asset) {
    return (
      <main className="asset-details asset-details--not-found">
        <h1>Asset introuvable</h1>
        <Link className="asset-details-link" to="/#assetspresentation">
          Retour aux assets
        </Link>
      </main>
    )
  }

  return (
    <main className="asset-details">
      <img className="asset-details-image" src={asset.src} alt={asset.alt} />
      <div className="asset-details-content">
        <h1>{asset.title}</h1>
        {asset.subtitle && <h2>{asset.subtitle}</h2>}
        <p>{asset.description}</p>
        <Link className="asset-details-link" to="/#assetspresentation">
          Retour aux assets
        </Link>
      </div>
    </main>
  )
}