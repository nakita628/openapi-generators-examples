import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSessions = os.getSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessions = os.postSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSessionsSessionId = os.getSessionsSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSessionsSessionId = os.patchSessionsSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsSessionIdRefresh = os.postSessionsSessionIdRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSessionsSessionIdReverificationsReverificationId =
  os.getSessionsSessionIdReverificationsReverificationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSessionsSessionIdRevoke = os.postSessionsSessionIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdTokens = os.postSessionsSessionIdTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSessionsSessionIdTokensTemplateName =
  os.postSessionsSessionIdTokensTemplateName.handler(async ({ input }) => { throw new Error('Not implemented') })
