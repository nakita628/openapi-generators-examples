import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTokensCreateUsingTempToken = os.postTokensCreateUsingTempToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTokensCreateForCard = os.postTokensCreateForCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensCbTokenId = os.getTokensCbTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
