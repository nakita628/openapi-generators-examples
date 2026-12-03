import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserEmails = os.getUserEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserEmailsEmail = os.getUserEmailsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserWorkspaces = os.getUserWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserWorkspacesWorkspacePermission = os.getUserWorkspacesWorkspacePermission.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserWorkspacesWorkspacePermissionsRepositories =
  os.getUserWorkspacesWorkspacePermissionsRepositories.handler(async ({ input }) => { throw new Error('Not implemented') })
