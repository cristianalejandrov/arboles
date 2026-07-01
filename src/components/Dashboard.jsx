import { useState } from 'react'
import Sidebar from './Sidebar'
import KpiCards from './KpiCards'
import PastureMap from './PastureMap'
import ZoneModal from './ZoneModal'
import GrapeVideoModal from './GrapeVideoModal'

export default function Dashboard({ onLogout }) {
  const [selectedZone, setSelectedZone] = useState(null)
  const [showVideo, setShowVideo] = useState(false)
  const [grapeCount, setGrapeCount] = useState(0)

  const handleZoneClick = (zone) => {
    setSelectedZone(zone)
    setShowVideo(false)
  }

  const handleOpenVideo = (count) => {
    setGrapeCount(count)
    setShowVideo(true)
  }

  const handleCloseVideo = () => {
    setShowVideo(false)
  }

  const handleCloseZone = () => {
    setSelectedZone(null)
    setShowVideo(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onLogout={onLogout} />

      <main className="ml-[220px] p-8">
        <KpiCards />
        <PastureMap onZoneClick={handleZoneClick} />
      </main>

      {selectedZone && (
        <ZoneModal
          zone={selectedZone}
          onClose={handleCloseZone}
          onUvasClick={handleOpenVideo}
        />
      )}

      {selectedZone && showVideo && (
        <GrapeVideoModal
          zone={selectedZone}
          count={grapeCount}
          onClose={handleCloseVideo}
        />
      )}
    </div>
  )
}
