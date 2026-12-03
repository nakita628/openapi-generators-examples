import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnections = os.getConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnections = os.postConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionsConnectionId = os.getConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConnectionsConnectionId = os.deleteConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchConnectionsConnectionId = os.patchConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConnectionsMetadata = os.postConnectionsMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchConnectionsMetadata = os.patchConnectionsMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnectionsConnectionIdToolsNameCalls =
  os.postConnectionsConnectionIdToolsNameCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
