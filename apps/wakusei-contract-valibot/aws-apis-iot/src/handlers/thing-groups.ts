import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putThingGroupsAddThingToThingGroup = os.putThingGroupsAddThingToThingGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getThingGroupsThingGroupName = os.getThingGroupsThingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postThingGroupsThingGroupName = os.postThingGroupsThingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteThingGroupsThingGroupName = os.deleteThingGroupsThingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchThingGroupsThingGroupName = os.patchThingGroupsThingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getThingGroups = os.getThingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getThingGroupsThingGroupNameThings = os.getThingGroupsThingGroupNameThings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putThingGroupsRemoveThingFromThingGroup =
  os.putThingGroupsRemoveThingFromThingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putThingGroupsUpdateThingGroupsForThing =
  os.putThingGroupsUpdateThingGroupsForThing.handler(async ({ input }) => { throw new Error('Not implemented') })
