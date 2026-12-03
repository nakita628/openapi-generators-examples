import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDiscoveryV2Attractions = os.getDiscoveryV2Attractions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoveryV2AttractionsId = os.getDiscoveryV2AttractionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoveryV2Classifications = os.getDiscoveryV2Classifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoveryV2ClassificationsGenresId =
  os.getDiscoveryV2ClassificationsGenresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryV2ClassificationsSegmentsId =
  os.getDiscoveryV2ClassificationsSegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryV2ClassificationsSubgenresId =
  os.getDiscoveryV2ClassificationsSubgenresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryV2ClassificationsId = os.getDiscoveryV2ClassificationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoveryV2Events = os.getDiscoveryV2Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryV2EventsId = os.getDiscoveryV2EventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryV2EventsIdImages = os.getDiscoveryV2EventsIdImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoveryV2Suggest = os.getDiscoveryV2Suggest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryV2Venues = os.getDiscoveryV2Venues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryV2VenuesId = os.getDiscoveryV2VenuesId.handler(async ({ input }) => { throw new Error('Not implemented') })
