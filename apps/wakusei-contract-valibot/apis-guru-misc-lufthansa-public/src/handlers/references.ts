import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReferencesAircraftAircraftCode = os.getReferencesAircraftAircraftCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReferencesAirlinesAirlineCode = os.getReferencesAirlinesAirlineCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReferencesAirportsNearestLatitudeLongitude =
  os.getReferencesAirportsNearestLatitudeLongitude.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReferencesAirportsAirportCode = os.getReferencesAirportsAirportCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReferencesCitiesCityCode = os.getReferencesCitiesCityCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReferencesCountriesCountryCode = os.getReferencesCountriesCountryCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
