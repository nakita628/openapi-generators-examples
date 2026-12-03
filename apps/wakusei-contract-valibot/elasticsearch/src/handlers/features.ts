import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeatures = os.getFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeaturesReset = os.postFeaturesReset.handler(async ({ input }) => { throw new Error('Not implemented') })
