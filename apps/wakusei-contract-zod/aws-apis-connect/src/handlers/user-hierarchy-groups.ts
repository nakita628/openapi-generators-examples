import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putUserHierarchyGroupsInstanceId = os.putUserHierarchyGroupsInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserHierarchyGroupsInstanceIdHierarchyGroupId =
  os.getUserHierarchyGroupsInstanceIdHierarchyGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserHierarchyGroupsInstanceIdHierarchyGroupId =
  os.deleteUserHierarchyGroupsInstanceIdHierarchyGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserHierarchyGroupsInstanceIdHierarchyGroupIdName =
  os.postUserHierarchyGroupsInstanceIdHierarchyGroupIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
