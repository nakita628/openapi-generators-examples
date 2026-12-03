import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnterpriseConnections = os.getEnterpriseConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnterpriseConnections = os.postEnterpriseConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnterpriseConnectionsEnterpriseConnectionId =
  os.getEnterpriseConnectionsEnterpriseConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnterpriseConnectionsEnterpriseConnectionId =
  os.deleteEnterpriseConnectionsEnterpriseConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEnterpriseConnectionsEnterpriseConnectionId =
  os.patchEnterpriseConnectionsEnterpriseConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterpriseConnectionsEnterpriseConnectionIdTestRuns =
  os.getEnterpriseConnectionsEnterpriseConnectionIdTestRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnterpriseConnectionsEnterpriseConnectionIdTestRuns =
  os.postEnterpriseConnectionsEnterpriseConnectionIdTestRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
