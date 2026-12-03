import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkspaces = os.getWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkspacesWorkspaceSlug = os.getWorkspacesWorkspaceSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
