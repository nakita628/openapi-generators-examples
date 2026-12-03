import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConversations = os.getConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsByIds = os.getConversationsByIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsCommunity = os.getConversationsCommunity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsCommunity = os.postConversationsCommunity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsCommunityConvId = os.putConversationsCommunityConvId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsCommunityConvIdJoin = os.postConversationsCommunityConvIdJoin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsCommunityConvIdParticipants =
  os.postConversationsCommunityConvIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsCommunityConvIdParticipants =
  os.deleteConversationsCommunityConvIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationdetails = os.getConversationsConversationdetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsDirect = os.getConversationsDirect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsDirect = os.postConversationsDirect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsFavorite = os.getConversationsFavorite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsGroup = os.postConversationsGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsGroupConvId = os.putConversationsGroupConvId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsGroupConvIdParticipants =
  os.postConversationsGroupConvIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsGroupConvIdParticipants =
  os.deleteConversationsGroupConvIdParticipants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsLabelLabelId = os.getConversationsLabelLabelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsMessagesFlag = os.getConversationsMessagesFlag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsMessagesItemId = os.getConversationsMessagesItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsModerateConvId = os.postConversationsModerateConvId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsResolveinvitetoken = os.getConversationsResolveinvitetoken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsSearch = os.getConversationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsUnmoderateConvId = os.postConversationsUnmoderateConvId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConvId = os.getConversationsConvId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConvIdArchive = os.postConversationsConvIdArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConvIdArchive = os.deleteConversationsConvIdArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConvIdConversationdetails =
  os.getConversationsConvIdConversationdetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConvIdFavorite = os.postConversationsConvIdFavorite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConvIdFavorite = os.deleteConversationsConvIdFavorite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConvIdItems = os.getConversationsConvIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConvIdLabel = os.postConversationsConvIdLabel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConvIdLabelLabelId =
  os.deleteConversationsConvIdLabelLabelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConvIdMessages = os.postConversationsConvIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConvIdMessagesFlag = os.getConversationsConvIdMessagesFlag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConvIdMessagesItemId =
  os.postConversationsConvIdMessagesItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsConvIdMessagesItemId = os.putConversationsConvIdMessagesItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConvIdMessagesItemId =
  os.deleteConversationsConvIdMessagesItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConvIdMessagesItemIdFlag =
  os.postConversationsConvIdMessagesItemIdFlag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsConvIdMessagesItemIdFlag =
  os.deleteConversationsConvIdMessagesItemIdFlag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConvIdMessagesItemIdLike =
  os.postConversationsConvIdMessagesItemIdLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsConvIdMessagesItemIdLike =
  os.deleteConversationsConvIdMessagesItemIdLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConvIdModerators = os.postConversationsConvIdModerators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConvIdModerators = os.deleteConversationsConvIdModerators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConvIdParticipants = os.getConversationsConvIdParticipants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConvIdPins = os.getConversationsConvIdPins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConvIdPinsItemId = os.postConversationsConvIdPinsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConvIdPinsItemId = os.deleteConversationsConvIdPinsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
