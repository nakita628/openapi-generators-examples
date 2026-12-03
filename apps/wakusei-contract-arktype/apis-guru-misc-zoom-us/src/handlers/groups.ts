import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupId = os.getGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupId = os.deleteGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupsGroupId = os.patchGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdLockSettings = os.getGroupsGroupIdLockSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupsGroupIdLockSettings = os.patchGroupsGroupIdLockSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsGroupIdMembers = os.getGroupsGroupIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsGroupIdMembers = os.postGroupsGroupIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupIdMembersMemberId = os.deleteGroupsGroupIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchGroupsGroupIdMembersMemberId = os.patchGroupsGroupIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsGroupIdSettings = os.getGroupsGroupIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGroupsGroupIdSettings = os.patchGroupsGroupIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGroupsGroupIdSettingsVirtualBackgrounds =
  os.postGroupsGroupIdSettingsVirtualBackgrounds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupIdSettingsVirtualBackgrounds =
  os.deleteGroupsGroupIdSettingsVirtualBackgrounds.handler(async ({ input }) => { throw new Error('Not implemented') })
