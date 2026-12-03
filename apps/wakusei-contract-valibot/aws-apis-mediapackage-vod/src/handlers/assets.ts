import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssets = os.getAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssets = os.postAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsId = os.getAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAssetsId = os.deleteAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
