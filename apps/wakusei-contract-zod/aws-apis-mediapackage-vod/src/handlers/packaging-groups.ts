import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putPackagingGroupsIdConfigureLogs = os.putPackagingGroupsIdConfigureLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPackagingGroups = os.getPackagingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPackagingGroups = os.postPackagingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPackagingGroupsId = os.getPackagingGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPackagingGroupsId = os.putPackagingGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePackagingGroupsId = os.deletePackagingGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
