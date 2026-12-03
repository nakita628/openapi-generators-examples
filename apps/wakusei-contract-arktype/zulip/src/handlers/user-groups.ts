import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserGroupsCreate = os.postUserGroupsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGroupsUserGroupIdMembers = os.getUserGroupsUserGroupIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserGroupsUserGroupIdMembers = os.postUserGroupsUserGroupIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserGroupsUserGroupId = os.patchUserGroupsUserGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserGroups = os.getUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserGroupsUserGroupIdSubgroups = os.getUserGroupsUserGroupIdSubgroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserGroupsUserGroupIdSubgroups = os.postUserGroupsUserGroupIdSubgroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserGroupsUserGroupIdMembersUserId =
  os.getUserGroupsUserGroupIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserGroupsUserGroupIdDeactivate = os.postUserGroupsUserGroupIdDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
