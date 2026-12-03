import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessages = os.getMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessages = os.postMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesMessageIdHistory = os.getMessagesMessageIdHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagesFlags = os.postMessagesFlags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesFlagsNarrow = os.postMessagesFlagsNarrow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesRender = os.postMessagesRender.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesMessageIdReactions = os.postMessagesMessageIdReactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMessagesMessageIdReactions = os.deleteMessagesMessageIdReactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagesMessageIdReadReceipts = os.getMessagesMessageIdReadReceipts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagesMatchesNarrow = os.getMessagesMatchesNarrow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesMessageId = os.getMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessagesMessageId = os.deleteMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMessagesMessageId = os.patchMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesMessageIdReport = os.postMessagesMessageIdReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagesMessageIdTyping = os.postMessagesMessageIdTyping.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
