import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPointsLatitudeLongitude = os.getPointsLatitudeLongitude.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPointsLatitudeLongitudeRadio = os.getPointsLatitudeLongitudeRadio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPointsLatitudeLongitudeStations = os.getPointsLatitudeLongitudeStations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
