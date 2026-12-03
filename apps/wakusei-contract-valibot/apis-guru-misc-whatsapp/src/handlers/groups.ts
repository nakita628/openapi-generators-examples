import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupId = os.getGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsGroupId = os.putGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupIdAdmins = os.deleteGroupsGroupIdAdmins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupsGroupIdAdmins = os.patchGroupsGroupIdAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdIcon = os.getGroupsGroupIdIcon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupIdIcon = os.postGroupsGroupIdIcon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupIdIcon = os.deleteGroupsGroupIdIcon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdInvite = os.getGroupsGroupIdInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupIdInvite = os.deleteGroupsGroupIdInvite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGroupsGroupIdLeave = os.postGroupsGroupIdLeave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupIdParticipants = os.deleteGroupsGroupIdParticipants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
