import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlace = os.getPlace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaceAddressStreetsPostcode = os.getPlaceAddressStreetsPostcode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlaceMetaCategories = os.getPlaceMetaCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaceMetaPlaceTypes = os.getPlaceMetaPlaceTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaceSearch = os.getPlaceSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaceTypeTypes = os.getPlaceTypeTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaceId = os.getPlaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaceTypeAtLatLon = os.getPlaceTypeAtLatLon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaceTypeOverlayZLatLonWidthHeight =
  os.getPlaceTypeOverlayZLatLonWidthHeight.handler(async ({ input }) => { throw new Error('Not implemented') })
