import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWallets = os.getWallets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWallets = os.postWallets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWalletsLagoId = os.getWalletsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWalletsLagoId = os.putWalletsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWalletsLagoId = os.deleteWalletsLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWalletsLagoIdMetadata = os.postWalletsLagoIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWalletsLagoIdMetadata = os.deleteWalletsLagoIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchWalletsLagoIdMetadata = os.patchWalletsLagoIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWalletsLagoIdMetadataKey = os.deleteWalletsLagoIdMetadataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWalletsLagoIdWalletTransactions = os.getWalletsLagoIdWalletTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
