import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessageReactions = os.getMessageReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessageReactions = os.postMessageReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessageReactionsId = os.getMessageReactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessageReactionsId = os.deleteMessageReactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
