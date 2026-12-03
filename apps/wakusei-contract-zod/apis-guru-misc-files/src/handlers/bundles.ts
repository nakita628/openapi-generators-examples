import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBundles = os.getBundles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBundles = os.postBundles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBundlesId = os.getBundlesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBundlesId = os.deleteBundlesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBundlesId = os.patchBundlesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBundlesIdShare = os.postBundlesIdShare.handler(async ({ input }) => { throw new Error('Not implemented') })
