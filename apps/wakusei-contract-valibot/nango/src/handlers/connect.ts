import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConnectSessions = os.postConnectSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnectSessionsReconnect = os.postConnectSessionsReconnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectSession = os.getConnectSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConnectSession = os.deleteConnectSession.handler(async ({ input }) => { throw new Error('Not implemented') })
