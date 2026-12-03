import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlaces = os.getPlaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlaces = os.postPlaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlacesCount = os.getPlacesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlacesMicrosoftGraphRoom = os.getPlacesMicrosoftGraphRoom.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlacesMicrosoftGraphRoomCount = os.getPlacesMicrosoftGraphRoomCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlacesPlaceId = os.getPlacesPlaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlacesPlaceId = os.deletePlacesPlaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPlacesPlaceId = os.patchPlacesPlaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlacesPlaceIdMicrosoftGraphRoom = os.getPlacesPlaceIdMicrosoftGraphRoom.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
