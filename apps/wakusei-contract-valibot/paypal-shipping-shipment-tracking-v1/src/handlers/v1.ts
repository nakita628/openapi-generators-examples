import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1ShippingTrackersBatch = os.postV1ShippingTrackersBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ShippingTrackers = os.getV1ShippingTrackers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ShippingTrackers = os.postV1ShippingTrackers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ShippingTrackersId = os.getV1ShippingTrackersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ShippingTrackersId = os.putV1ShippingTrackersId.handler(async ({ input }) => { throw new Error('Not implemented') })
