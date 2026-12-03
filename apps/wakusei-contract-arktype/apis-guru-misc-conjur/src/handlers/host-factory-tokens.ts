import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postHostFactoryTokens = os.postHostFactoryTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHostFactoryTokensToken = os.deleteHostFactoryTokensToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
