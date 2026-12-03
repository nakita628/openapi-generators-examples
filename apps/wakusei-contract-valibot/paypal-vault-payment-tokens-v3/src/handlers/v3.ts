import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3VaultPaymentTokens = os.getV3VaultPaymentTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3VaultPaymentTokens = os.postV3VaultPaymentTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3VaultPaymentTokensId = os.getV3VaultPaymentTokensId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV3VaultPaymentTokensId = os.deleteV3VaultPaymentTokensId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3VaultSetupTokens = os.postV3VaultSetupTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3VaultSetupTokensId = os.getV3VaultSetupTokensId.handler(async ({ input }) => { throw new Error('Not implemented') })
