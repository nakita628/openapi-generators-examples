import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSessions = os.postSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSessions = os.deleteSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
