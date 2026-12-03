import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkspaces = os.getWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkspaces = os.postWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkspacesWorkspaceId = os.getWorkspacesWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWorkspacesWorkspaceId = os.putWorkspacesWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkspacesWorkspaceId = os.deleteWorkspacesWorkspaceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
