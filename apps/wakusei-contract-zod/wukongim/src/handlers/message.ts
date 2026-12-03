import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMessageSend = os.postMessageSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessageSendbatch = os.postMessageSendbatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessageSync = os.postMessageSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessageSyncack = os.postMessageSyncack.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessage = os.postMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessageEvent = os.postMessageEvent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessageEventsync = os.postMessageEventsync.handler(async ({ input }) => { throw new Error('Not implemented') })
