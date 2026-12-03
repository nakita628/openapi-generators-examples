import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauthConnections = os.getOauthConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthConnectionsOauthConnectionId = os.getOauthConnectionsOauthConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
