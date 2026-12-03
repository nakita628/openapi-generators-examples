import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkerFeatures = os.getWorkerFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkerFeaturesUserId = os.getWorkerFeaturesUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
