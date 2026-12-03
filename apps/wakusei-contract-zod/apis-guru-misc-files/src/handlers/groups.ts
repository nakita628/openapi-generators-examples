import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupIdMembershipsUserId = os.deleteGroupsGroupIdMembershipsUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupsGroupIdMembershipsUserId = os.patchGroupsGroupIdMembershipsUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsGroupIdPermissions = os.getGroupsGroupIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsGroupIdUsers = os.getGroupsGroupIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupIdUsers = os.postGroupsGroupIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsId = os.getGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsId = os.deleteGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupsId = os.patchGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
