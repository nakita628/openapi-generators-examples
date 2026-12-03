import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessagesId = os.getMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesId = os.postMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMessagesId = os.putMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessagesId = os.deleteMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesIdAction = os.postMessagesIdAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesIdCommit = os.postMessagesIdCommit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesIdReaction = os.postMessagesIdReaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessagesIdReactionType = os.deleteMessagesIdReactionType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagesIdReactions = os.getMessagesIdReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesIdTranslate = os.postMessagesIdTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesParentIdReplies = os.getMessagesParentIdReplies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
