import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroups = os.putGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsCategories = os.putGroupsCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsCategoriesGroupCategoryId = os.getGroupsCategoriesGroupCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGroupsCategoriesGroupCategoryId = os.postGroupsCategoriesGroupCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteGroupsCategoriesGroupCategoryId =
  os.deleteGroupsCategoriesGroupCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsTree = os.getGroupsTree.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupId = os.getGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupId = os.postGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupId = os.deleteGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupIdReload = os.postGroupsGroupIdReload.handler(async ({ input }) => { throw new Error('Not implemented') })
