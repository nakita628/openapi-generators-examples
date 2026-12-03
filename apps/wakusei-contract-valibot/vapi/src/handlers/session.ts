import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSession = os.getSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSession = os.postSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSessionId = os.getSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSessionId = os.deleteSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSessionId = os.patchSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
