import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeature = os.getFeature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeatureFeatureId = os.getFeatureFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
