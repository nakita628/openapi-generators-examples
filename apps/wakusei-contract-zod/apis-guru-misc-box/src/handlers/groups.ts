import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsTerminateSessions = os.postGroupsTerminateSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsGroupId = os.getGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsGroupId = os.putGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupId = os.deleteGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdCollaborations = os.getGroupsGroupIdCollaborations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsGroupIdMemberships = os.getGroupsGroupIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
