import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPublicApiV1InboxesInboxIdentifier = os.getPublicApiV1InboxesInboxIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPublicApiV1InboxesInboxIdentifierContacts =
  os.postPublicApiV1InboxesInboxIdentifierContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier =
  os.getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier =
  os.patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations =
  os.getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations =
  os.postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId =
  os.getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus =
  os.postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping =
  os.postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen =
  os.postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages =
  os.getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages =
  os.postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId =
  os.patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
