import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMediaAssets = os.getMediaAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaAssetsId = os.getMediaAssetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
