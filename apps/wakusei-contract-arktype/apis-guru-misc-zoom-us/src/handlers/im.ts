import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postImChatMessages = os.postImChatMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putImChatMessagesMessageId = os.putImChatMessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteImChatMessagesMessageId = os.deleteImChatMessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImChatSessions = os.getImChatSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImChatSessionsSessionId = os.getImChatSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImGroups = os.getImGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImGroups = os.postImGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImGroupsGroupId = os.getImGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImGroupsGroupId = os.deleteImGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchImGroupsGroupId = os.patchImGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImGroupsGroupIdMembers = os.getImGroupsGroupIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postImGroupsGroupIdMembers = os.postImGroupsGroupIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteImGroupsGroupIdMembersMemberId = os.deleteImGroupsGroupIdMembersMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postImUsersMeChatMessages = os.postImUsersMeChatMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImUsersUserIdChatMessages = os.getImUsersUserIdChatMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
