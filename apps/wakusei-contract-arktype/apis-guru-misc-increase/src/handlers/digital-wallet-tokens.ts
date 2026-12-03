import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDigitalWalletTokens = os.getDigitalWalletTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDigitalWalletTokensDigitalWalletTokenId =
  os.getDigitalWalletTokensDigitalWalletTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
