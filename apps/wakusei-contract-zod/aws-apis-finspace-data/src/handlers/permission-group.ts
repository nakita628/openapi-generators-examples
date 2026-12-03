import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPermissionGroupPermissionGroupIdUsersUserId =
  os.postPermissionGroupPermissionGroupIdUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePermissionGroupPermissionGroupIdUsersUserId =
  os.deletePermissionGroupPermissionGroupIdUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPermissionGroup = os.postPermissionGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionGroupPermissionGroupId = os.getPermissionGroupPermissionGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPermissionGroupPermissionGroupId = os.putPermissionGroupPermissionGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePermissionGroupPermissionGroupId =
  os.deletePermissionGroupPermissionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPermissionGroupPermissionGroupIdUsersMaxResults =
  os.getPermissionGroupPermissionGroupIdUsersMaxResults.handler(async ({ input }) => { throw new Error('Not implemented') })
