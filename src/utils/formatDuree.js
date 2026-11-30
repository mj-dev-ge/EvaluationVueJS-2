// Transforme une durée en minutes en texte lisible : 94 -> "1h34"
export function formatDuree(minutesTotales) {
  const heures = Math.floor(minutesTotales / 60)
  const minutes = String(minutesTotales % 60).padStart(2, '0')
  return `${heures}h${minutes}`
}
