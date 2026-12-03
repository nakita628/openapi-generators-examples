import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConversationsConversationIdOffer = os.postConversationsConversationIdOffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsIdOffer = os.postConversationsIdOffer.handler(async ({ input }) => { throw new Error('Not implemented') })
