import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeliveryEstimate = os.getDeliveryEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeliveryPools = os.getDeliveryPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeliveryPools = os.postDeliveryPools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeliveryPoolsDeliveryPoolId = os.getDeliveryPoolsDeliveryPoolId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeliveryPoolsDeliveryPoolId = os.putDeliveryPoolsDeliveryPoolId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDeliveryPoolsDeliveryPoolId = os.deleteDeliveryPoolsDeliveryPoolId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDeliveryPoolsDeliveryPoolId = os.patchDeliveryPoolsDeliveryPoolId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDeliveryPoolsDeliveryPoolIdAvailabilityRelative =
  os.getDeliveryPoolsDeliveryPoolIdAvailabilityRelative.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDeliveryPoolsDeliveryPoolIdAvailabilityRelative =
  os.putDeliveryPoolsDeliveryPoolIdAvailabilityRelative.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDeliveryPoolsDeliveryPoolIdHours = os.putDeliveryPoolsDeliveryPoolIdHours.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeliveryPoolsDeliveryPoolIdRestaurants =
  os.putDeliveryPoolsDeliveryPoolIdRestaurants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeliveryPoolsDeliveryPoolIdRestaurants =
  os.deleteDeliveryPoolsDeliveryPoolIdRestaurants.handler(async ({ input }) => { throw new Error('Not implemented') })
