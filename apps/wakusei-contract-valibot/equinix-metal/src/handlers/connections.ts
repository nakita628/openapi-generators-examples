import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnectionsConnectionId = os.getConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConnectionsConnectionId = os.putConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConnectionsConnectionId = os.deleteConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionsConnectionIdEvents = os.getConnectionsConnectionIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionsConnectionIdPorts = os.getConnectionsConnectionIdPorts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionsConnectionIdVirtualCircuits =
  os.getConnectionsConnectionIdVirtualCircuits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionsConnectionIdPortsId = os.getConnectionsConnectionIdPortsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionsConnectionIdPortsIdEvents =
  os.getConnectionsConnectionIdPortsIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionsConnectionIdPortsPortIdVirtualCircuits =
  os.getConnectionsConnectionIdPortsPortIdVirtualCircuits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnectionsConnectionIdPortsPortIdVirtualCircuits =
  os.postConnectionsConnectionIdPortsPortIdVirtualCircuits.handler(async ({ input }) => { throw new Error('Not implemented') })
