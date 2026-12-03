import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSmsMessages = os.getSmsMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmsMessages = os.postSmsMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmsMessagesId = os.getSmsMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSmsMessagesId = os.deleteSmsMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSmsMessagesId = os.patchSmsMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
