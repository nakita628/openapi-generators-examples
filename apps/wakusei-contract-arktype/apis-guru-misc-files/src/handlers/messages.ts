import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessages = os.getMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessages = os.postMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesId = os.getMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMessagesId = os.deleteMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMessagesId = os.patchMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
