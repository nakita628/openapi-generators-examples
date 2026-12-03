import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCountry = os.getCountry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCountryRegion = os.getCountryRegion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCountryRegionDistrict = os.getCountryRegionDistrict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCountryRegionDistrictWard = os.getCountryRegionDistrictWard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCountryRegionDistrictWardStreet = os.getCountryRegionDistrictWardStreet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
