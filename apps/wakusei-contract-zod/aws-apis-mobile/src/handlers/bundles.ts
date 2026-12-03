import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBundlesBundleId = os.getBundlesBundleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBundlesBundleId = os.postBundlesBundleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBundles = os.getBundles.handler(async ({ input }) => { throw new Error('Not implemented') })
