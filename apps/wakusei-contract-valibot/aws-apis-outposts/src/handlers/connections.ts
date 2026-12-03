import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnectionsConnectionId = os.getConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConnections = os.postConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
