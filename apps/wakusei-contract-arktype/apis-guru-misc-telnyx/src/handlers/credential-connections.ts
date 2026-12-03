import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCredentialConnections = os.getCredentialConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCredentialConnections = os.postCredentialConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCredentialConnectionsId = os.getCredentialConnectionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCredentialConnectionsId = os.deleteCredentialConnectionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCredentialConnectionsId = os.patchCredentialConnectionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
