import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Cities = os.getV1Cities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Countries = os.getV1Countries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CountriesCountryId = os.getV1CountriesCountryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Latest = os.getV1Latest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LatestLocationId = os.getV1LatestLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Locations = os.getV1Locations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocationsLocationId = os.getV1LocationsLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Measurements = os.getV1Measurements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Parameters = os.getV1Parameters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Sources = os.getV1Sources.handler(async ({ input }) => { throw new Error('Not implemented') })
