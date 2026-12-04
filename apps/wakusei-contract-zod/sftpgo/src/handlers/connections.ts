import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnections = os.getConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConnectionsConnectionID = os.deleteConnectionsConnectionID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
