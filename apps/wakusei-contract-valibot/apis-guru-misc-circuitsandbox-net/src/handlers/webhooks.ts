import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooks = os.getWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooks = os.deleteWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksIncomingCreateConversationId =
  os.postWebhooksIncomingCreateConversationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksIncomingUserUserId = os.getWebhooksIncomingUserUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksIncomingWebhookId = os.postWebhooksIncomingWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebhooksIncomingWebhookId = os.deleteWebhooksIncomingWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksPresence = os.postWebhooksPresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksPresenceId = os.putWebhooksPresenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksId = os.getWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksId = os.putWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksId = os.deleteWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
