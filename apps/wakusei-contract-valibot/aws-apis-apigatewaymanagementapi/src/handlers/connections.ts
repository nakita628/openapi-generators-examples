import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnectionsConnectionId = os.getConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConnectionsConnectionId = os.postConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConnectionsConnectionId = os.deleteConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
