import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimeLocationFeatures = os.getTimeLocationFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimeLocationFeatures = os.postTimeLocationFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimeLocationFeaturesId = os.getTimeLocationFeaturesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTimeLocationFeaturesId = os.putTimeLocationFeaturesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTimeLocationFeaturesId = os.deleteTimeLocationFeaturesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTimeLocationFeaturesId = os.patchTimeLocationFeaturesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
