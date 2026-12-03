import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkspacesList = os.getWorkspacesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkspacesAllowedDomainAutoInvite = os.getWorkspacesAllowedDomainAutoInvite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkspacesUsers = os.getWorkspacesUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkspacesSessionWorkspaceStatus = os.postWorkspacesSessionWorkspaceStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesSessionWorkspaceRetention =
  os.postWorkspacesSessionWorkspaceRetention.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkspacesListAsSuperadmin = os.getWorkspacesListAsSuperadmin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesCreate = os.postWorkspacesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkspacesExists = os.postWorkspacesExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkspacesExistsUsername = os.postWorkspacesExistsUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesUnarchiveWorkspace = os.postWorkspacesUnarchiveWorkspace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWorkspacesDeleteWorkspace = os.deleteWorkspacesDeleteWorkspace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
