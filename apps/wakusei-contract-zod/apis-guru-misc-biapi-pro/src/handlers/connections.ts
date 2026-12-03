import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnections = os.getConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionsIdConnectionLogs = os.getConnectionsIdConnectionLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionsIdConnectionSources = os.getConnectionsIdConnectionSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConnectionsIdConnectionSourcesIdSource =
  os.postConnectionsIdConnectionSourcesIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectionsIdConnectionSourcesIdSource =
  os.putConnectionsIdConnectionSourcesIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConnectionsIdConnectionSourcesIdSource =
  os.deleteConnectionsIdConnectionSourcesIdSource.handler(async ({ input }) => { throw new Error('Not implemented') })
