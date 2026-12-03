import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChatTools = os.getChatTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChatExecute = os.postChatExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChatCompletion = os.postChatCompletion.handler(async ({ input }) => { throw new Error('Not implemented') })
