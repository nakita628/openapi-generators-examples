import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSessions = os.postSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSessionsSocket = os.getSessionsSocket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSessionsIdSession = os.putSessionsIdSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSessionsIdSessionStatus = os.putSessionsIdSessionStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
