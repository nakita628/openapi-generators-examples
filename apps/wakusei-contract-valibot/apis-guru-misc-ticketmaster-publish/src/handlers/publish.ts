import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPublishV2Attractions = os.postPublishV2Attractions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPublishV2AttractionsId = os.patchPublishV2AttractionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPublishV2AttractionsIdVideos = os.postPublishV2AttractionsIdVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPublishV2Entitlements = os.postPublishV2Entitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPublishV2Events = os.postPublishV2Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPublishV2EventsId = os.patchPublishV2EventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPublishV2EventsIdVideos = os.postPublishV2EventsIdVideos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPublishV2Extensions = os.postPublishV2Extensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPublishV2Venues = os.postPublishV2Venues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPublishV2VenuesId = os.patchPublishV2VenuesId.handler(async ({ input }) => { throw new Error('Not implemented') })
