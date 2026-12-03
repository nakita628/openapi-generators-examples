import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putChannelsTargetAckMessage = os.putChannelsTargetAckMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsTarget = os.getChannelsTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsTarget = os.deleteChannelsTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChannelsTarget = os.patchChannelsTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsTargetMembers = os.getChannelsTargetMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTargetInvites = os.postChannelsTargetInvites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsTargetMessages = os.getChannelsTargetMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsTargetMessages = os.postChannelsTargetMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsTargetSearch = os.postChannelsTargetSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTargetMessagesMsgPin = os.postChannelsTargetMessagesMsgPin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChannelsTargetMessagesMsgPin = os.deleteChannelsTargetMessagesMsgPin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsTargetMessagesMsg = os.getChannelsTargetMessagesMsg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChannelsTargetMessagesMsg = os.deleteChannelsTargetMessagesMsg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchChannelsTargetMessagesMsg = os.patchChannelsTargetMessagesMsg.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChannelsTargetMessagesBulk = os.deleteChannelsTargetMessagesBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsCreate = os.postChannelsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChannelsGroupIdRecipientsMemberId = os.putChannelsGroupIdRecipientsMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChannelsGroupIdRecipientsMemberId =
  os.deleteChannelsGroupIdRecipientsMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsTargetJoinCall = os.postChannelsTargetJoinCall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putChannelsTargetEndRingTargetUser = os.putChannelsTargetEndRingTargetUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putChannelsTargetPermissionsRoleId = os.putChannelsTargetPermissionsRoleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putChannelsTargetPermissionsDefault = os.putChannelsTargetPermissionsDefault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putChannelsTargetMessagesMsgReactionsEmoji =
  os.putChannelsTargetMessagesMsgReactionsEmoji.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsTargetMessagesMsgReactionsEmoji =
  os.deleteChannelsTargetMessagesMsgReactionsEmoji.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsTargetMessagesMsgReactions =
  os.deleteChannelsTargetMessagesMsgReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsChannelIdWebhooks = os.getChannelsChannelIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsChannelIdWebhooks = os.postChannelsChannelIdWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
