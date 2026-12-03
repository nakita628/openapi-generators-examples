import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getZones = os.getZones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getZonesType = os.getZonesType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getZonesTypeZoneId = os.getZonesTypeZoneId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getZonesTypeZoneIdForecast = os.getZonesTypeZoneIdForecast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getZonesTypeZoneIdRadio = os.getZonesTypeZoneIdRadio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getZonesForecastZoneIdObservations = os.getZonesForecastZoneIdObservations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getZonesForecastZoneIdStations = os.getZonesForecastZoneIdStations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
