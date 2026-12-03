import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupId = os.getGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsGroupId = os.deleteGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdUsers = os.getGroupsGroupIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdVideos = os.getGroupsGroupIdVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsGroupIdVideosVideoId = os.getGroupsGroupIdVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putGroupsGroupIdVideosVideoId = os.putGroupsGroupIdVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteGroupsGroupIdVideosVideoId = os.deleteGroupsGroupIdVideosVideoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
