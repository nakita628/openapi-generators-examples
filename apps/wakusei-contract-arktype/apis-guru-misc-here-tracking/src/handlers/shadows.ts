import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postShadowsV2Batch = os.postShadowsV2Batch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShadowsV2Health = os.getShadowsV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShadowsV2Version = os.getShadowsV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShadowsV2TrackingId = os.getShadowsV2TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putShadowsV2TrackingId = os.putShadowsV2TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteShadowsV2TrackingId = os.deleteShadowsV2TrackingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShadowsV2TrackingIdState = os.getShadowsV2TrackingIdState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShadowsV2TrackingIdStateSelector = os.getShadowsV2TrackingIdStateSelector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShadowsV4 = os.getShadowsV4.handler(async ({ input }) => { throw new Error('Not implemented') })
