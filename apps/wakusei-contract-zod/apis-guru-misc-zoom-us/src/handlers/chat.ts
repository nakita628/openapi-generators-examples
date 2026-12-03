import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChatChannelsChannelId = os.getChatChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChatChannelsChannelId = os.deleteChatChannelsChannelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchChatChannelsChannelId = os.patchChatChannelsChannelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChatChannelsChannelIdMembersMe = os.postChatChannelsChannelIdMembersMe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChatChannelsChannelIdMembersMe = os.deleteChatChannelsChannelIdMembersMe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChatChannelsChannelIdMembersMemberId =
  os.deleteChatChannelsChannelIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatUsersMeContacts = os.getChatUsersMeContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatUsersMeContactsContactId = os.getChatUsersMeContactsContactId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChatUsersUserIdChannels = os.getChatUsersUserIdChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChatUsersUserIdChannels = os.postChatUsersUserIdChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChatUsersUserIdChannelsChannelId = os.getChatUsersUserIdChannelsChannelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChatUsersUserIdChannelsChannelId =
  os.deleteChatUsersUserIdChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChatUsersUserIdChannelsChannelId =
  os.patchChatUsersUserIdChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatUsersUserIdChannelsChannelIdMembers =
  os.getChatUsersUserIdChannelsChannelIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChatUsersUserIdChannelsChannelIdMembers =
  os.postChatUsersUserIdChannelsChannelIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChatUsersUserIdChannelsChannelIdMembersMemberId =
  os.deleteChatUsersUserIdChannelsChannelIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatUsersUserIdMessages = os.getChatUsersUserIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChatUsersUserIdMessages = os.postChatUsersUserIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putChatUsersUserIdMessagesMessageId = os.putChatUsersUserIdMessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChatUsersUserIdMessagesMessageId =
  os.deleteChatUsersUserIdMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
