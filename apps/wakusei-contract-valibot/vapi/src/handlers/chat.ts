import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChat = os.getChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChat = os.postChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatId = os.getChatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChatId = os.deleteChatId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChatResponses = os.postChatResponses.handler(async ({ input }) => { throw new Error('Not implemented') })
