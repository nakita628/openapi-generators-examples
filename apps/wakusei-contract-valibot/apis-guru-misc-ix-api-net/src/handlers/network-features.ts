import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworkFeatures = os.getNetworkFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworkFeaturesId = os.getNetworkFeaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
