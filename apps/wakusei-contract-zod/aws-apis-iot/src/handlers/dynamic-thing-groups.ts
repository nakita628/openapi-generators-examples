import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDynamicThingGroupsThingGroupName = os.postDynamicThingGroupsThingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDynamicThingGroupsThingGroupName =
  os.deleteDynamicThingGroupsThingGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDynamicThingGroupsThingGroupName =
  os.patchDynamicThingGroupsThingGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
