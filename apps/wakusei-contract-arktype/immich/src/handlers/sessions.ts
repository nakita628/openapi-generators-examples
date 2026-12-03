import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSessions = os.getSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessions = os.postSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSessions = os.deleteSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSessionsId = os.putSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSessionsId = os.deleteSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsIdLock = os.postSessionsIdLock.handler(async ({ input }) => { throw new Error('Not implemented') })
