import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkspacesWorkspaceId = os.getWorkspacesWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkspacesWorkspaceId = os.deleteWorkspacesWorkspaceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
