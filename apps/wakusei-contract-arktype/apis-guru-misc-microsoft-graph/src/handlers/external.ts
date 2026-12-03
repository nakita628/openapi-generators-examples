import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExternal = os.getExternal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExternal = os.patchExternal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnections = os.getExternalConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExternalConnections = os.postExternalConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsCount = os.getExternalConnectionsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExternalConnectionsExternalConnectionId =
  os.getExternalConnectionsExternalConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExternalConnectionsExternalConnectionId =
  os.deleteExternalConnectionsExternalConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExternalConnectionsExternalConnectionId =
  os.patchExternalConnectionsExternalConnectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsExternalConnectionIdGroups =
  os.getExternalConnectionsExternalConnectionIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExternalConnectionsExternalConnectionIdGroups =
  os.postExternalConnectionsExternalConnectionIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsExternalConnectionIdGroupsCount =
  os.getExternalConnectionsExternalConnectionIdGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupId =
  os.getExternalConnectionsExternalConnectionIdGroupsExternalGroupId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupId =
  os.deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId =
  os.patchExternalConnectionsExternalConnectionIdGroupsExternalGroupId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers =
  os.getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers =
  os.postExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembers.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount =
  os.getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId =
  os.getExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId =
  os.deleteExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId =
  os.patchExternalConnectionsExternalConnectionIdGroupsExternalGroupIdMembersIdentityId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getExternalConnectionsExternalConnectionIdItems =
  os.getExternalConnectionsExternalConnectionIdItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExternalConnectionsExternalConnectionIdItems =
  os.postExternalConnectionsExternalConnectionIdItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsExternalConnectionIdItemsCount =
  os.getExternalConnectionsExternalConnectionIdItemsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsExternalConnectionIdItemsExternalItemId =
  os.getExternalConnectionsExternalConnectionIdItemsExternalItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExternalConnectionsExternalConnectionIdItemsExternalItemId =
  os.deleteExternalConnectionsExternalConnectionIdItemsExternalItemId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchExternalConnectionsExternalConnectionIdItemsExternalItemId =
  os.patchExternalConnectionsExternalConnectionIdItemsExternalItemId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getExternalConnectionsExternalConnectionIdOperations =
  os.getExternalConnectionsExternalConnectionIdOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExternalConnectionsExternalConnectionIdOperations =
  os.postExternalConnectionsExternalConnectionIdOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsExternalConnectionIdOperationsCount =
  os.getExternalConnectionsExternalConnectionIdOperationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalConnectionsExternalConnectionIdOperationsConnectionOperationId =
  os.getExternalConnectionsExternalConnectionIdOperationsConnectionOperationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId =
  os.deleteExternalConnectionsExternalConnectionIdOperationsConnectionOperationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId =
  os.patchExternalConnectionsExternalConnectionIdOperationsConnectionOperationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getExternalConnectionsExternalConnectionIdSchema =
  os.getExternalConnectionsExternalConnectionIdSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExternalConnectionsExternalConnectionIdSchema =
  os.deleteExternalConnectionsExternalConnectionIdSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExternalConnectionsExternalConnectionIdSchema =
  os.patchExternalConnectionsExternalConnectionIdSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
