import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPortalSessions = os.postPortalSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortalSessionsPortalSessionIdActivate =
  os.postPortalSessionsPortalSessionIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortalSessionsPortalSessionIdLogout =
  os.postPortalSessionsPortalSessionIdLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortalSessionsPortalSessionId = os.getPortalSessionsPortalSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
