import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWorkspaces = os.postWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkspacesWorkspaceId = os.getWorkspacesWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWorkspacesWorkspaceId = os.putWorkspacesWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkspacesWorkspaceId = os.deleteWorkspacesWorkspaceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesWorkspaceIdPublish = os.postWorkspacesWorkspaceIdPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesWorkspaceIdUnpublish = os.postWorkspacesWorkspaceIdUnpublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesWorkspaceIdImport = os.postWorkspacesWorkspaceIdImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesWorkspaceIdExport = os.postWorkspacesWorkspaceIdExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkspacesWorkspaceIdGroups = os.getWorkspacesWorkspaceIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkspacesSearch = os.postWorkspacesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
