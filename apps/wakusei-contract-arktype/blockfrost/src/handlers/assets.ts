import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssets = os.getAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAsset = os.getAssetsAsset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetHistory = os.getAssetsAssetHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetTxs = os.getAssetsAssetTxs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetTransactions = os.getAssetsAssetTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssetsAssetAddresses = os.getAssetsAssetAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsAssetUtxos = os.getAssetsAssetUtxos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssetsPolicyPolicyId = os.getAssetsPolicyPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
