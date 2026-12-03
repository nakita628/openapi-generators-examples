import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssets = os.getAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssets = os.postAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetId = os.getAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetsAssetId = os.deleteAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAssetsAssetId = os.patchAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
