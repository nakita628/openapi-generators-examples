import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postActorTokens = os.postActorTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActorTokensActorTokenIdRevoke = os.postActorTokensActorTokenIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
