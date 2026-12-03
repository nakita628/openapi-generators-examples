import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStationsStationIdObservations = os.getStationsStationIdObservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStationsStationIdObservationsLatest =
  os.getStationsStationIdObservationsLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStationsStationIdObservationsTime = os.getStationsStationIdObservationsTime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStationsStationIdTafs = os.getStationsStationIdTafs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStationsStationIdTafsDateTime = os.getStationsStationIdTafsDateTime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStations = os.getStations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStationsStationId = os.getStationsStationId.handler(async ({ input }) => { throw new Error('Not implemented') })
