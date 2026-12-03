import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdMemberships = os.getGroupsGroupIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putGroupsGroupIdMemberships = os.putGroupsGroupIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupsGroupIdMemberships = os.patchGroupsGroupIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsId = os.getGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsId = os.putGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsId = os.deleteGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupsId = os.patchGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
