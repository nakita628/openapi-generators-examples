import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChargingLocations = os.getChargingLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChargingLocations = os.postChargingLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChargingLocationsChargingLocationId =
  os.getChargingLocationsChargingLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChargingLocationsChargingLocationId =
  os.putChargingLocationsChargingLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChargingLocationsChargingLocationId =
  os.deleteChargingLocationsChargingLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
