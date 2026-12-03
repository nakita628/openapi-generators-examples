import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAsset = os.getAsset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetAssetId = os.getAssetAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetAssetIdContributor = os.getAssetAssetIdContributor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
