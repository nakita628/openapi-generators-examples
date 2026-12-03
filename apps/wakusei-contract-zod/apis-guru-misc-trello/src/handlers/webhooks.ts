import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooks = os.putWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksIdWebhook = os.getWebhooksIdWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksIdWebhook = os.putWebhooksIdWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksIdWebhook = os.deleteWebhooksIdWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksIdWebhookActive = os.putWebhooksIdWebhookActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebhooksIdWebhookCallbackURL = os.putWebhooksIdWebhookCallbackURL.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebhooksIdWebhookDescription = os.putWebhooksIdWebhookDescription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebhooksIdWebhookIdModel = os.putWebhooksIdWebhookIdModel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhooksIdWebhookField = os.getWebhooksIdWebhookField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
