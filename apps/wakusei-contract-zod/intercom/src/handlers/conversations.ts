import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConversationsConversationIdTags = os.postConversationsConversationIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConversationIdTagsTagId =
  os.deleteConversationsConversationIdTagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversations = os.getConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversations = os.postConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationId = os.getConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsConversationId = os.putConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConversationId = os.deleteConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsSearch = os.postConversationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConversationIdReply = os.postConversationsConversationIdReply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConversationIdParts = os.postConversationsConversationIdParts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConversationIdCustomers =
  os.postConversationsConversationIdCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsConversationIdCustomersContactId =
  os.deleteConversationsConversationIdCustomersContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsIdHandlingEvents = os.getConversationsIdHandlingEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsIdHitlEvents = os.getConversationsIdHitlEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsIdSideConversations = os.getConversationsIdSideConversations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConversationIdRating =
  os.postConversationsConversationIdRating.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsRedact = os.postConversationsRedact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsIdMerge = os.postConversationsIdMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConversationIdConvert =
  os.postConversationsConversationIdConvert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsDeleted = os.getConversationsDeleted.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsStreamToken = os.postConversationsStreamToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsStreamToken = os.deleteConversationsStreamToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsAttributes = os.getConversationsAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsAttributes = os.postConversationsAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsAttributesId = os.getConversationsAttributesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsAttributesId = os.putConversationsAttributesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsAttributesId = os.deleteConversationsAttributesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsAttributesIdOptions = os.postConversationsAttributesIdOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsAttributesIdOptionsOptionId =
  os.putConversationsAttributesIdOptionsOptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsAttributesIdOptionsOptionId =
  os.deleteConversationsAttributesIdOptionsOptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
