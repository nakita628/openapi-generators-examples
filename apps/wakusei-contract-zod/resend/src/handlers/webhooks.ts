import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooks = os.getWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksWebhookId = os.getWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksWebhookId = os.deleteWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWebhooksWebhookId = os.patchWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksWebhookIdSigningSecretRotate =
  os.postWebhooksWebhookIdSigningSecretRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksWebhookIdEvents = os.getWebhooksWebhookIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhooksWebhookIdEventsEventId = os.getWebhooksWebhookIdEventsEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksWebhookIdEventsEventIdReplay =
  os.postWebhooksWebhookIdEventsEventIdReplay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksWebhookIdEventsEventIdAttempts =
  os.getWebhooksWebhookIdEventsEventIdAttempts.handler(async ({ input }) => { throw new Error('Not implemented') })
