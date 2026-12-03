import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRoadDistance = os.postRoadDistance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoadDistanceConfirmCarbonOffset = os.patchRoadDistanceConfirmCarbonOffset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRoadDistanceConfirmPayment = os.patchRoadDistanceConfirmPayment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRoadDistanceConfirmPlanting = os.patchRoadDistanceConfirmPlanting.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRoadDistanceConfirmTransaction = os.patchRoadDistanceConfirmTransaction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
