import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSessions = os.getSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessions = os.postSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSessions = os.patchSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
