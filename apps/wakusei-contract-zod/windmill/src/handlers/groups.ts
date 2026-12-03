import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupsList = os.getGroupsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsListWithWorkspaces = os.getGroupsListWithWorkspaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsGetName = os.getGroupsGetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsCreate = os.postGroupsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsUpdateName = os.postGroupsUpdateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsDeleteName = os.deleteGroupsDeleteName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsAdduserName = os.postGroupsAdduserName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsRemoveuserName = os.postGroupsRemoveuserName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsExport = os.getGroupsExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsOverwrite = os.postGroupsOverwrite.handler(async ({ input }) => { throw new Error('Not implemented') })
