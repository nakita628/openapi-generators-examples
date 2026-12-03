import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooks = os.getWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooks = os.deleteWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksAuth = os.getWebhooksAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksAuth = os.postWebhooksAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksAuth = os.deleteWebhooksAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksAuthIdAuth = os.postWebhooksAuthIdAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksAuthIdAuth = os.putWebhooksAuthIdAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksAuthIdAuth = os.deleteWebhooksAuthIdAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksIdWebhook = os.postWebhooksIdWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksIdWebhook = os.putWebhooksIdWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksIdWebhook = os.deleteWebhooksIdWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksIdWebhookAddToData = os.getWebhooksIdWebhookAddToData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksIdWebhookAddToData = os.postWebhooksIdWebhookAddToData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebhooksIdWebhookAddToData = os.deleteWebhooksIdWebhookAddToData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhooksIdWebhookAddToDataKey = os.getWebhooksIdWebhookAddToDataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksIdWebhookAddToDataKey = os.postWebhooksIdWebhookAddToDataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebhooksIdWebhookAddToDataKey = os.deleteWebhooksIdWebhookAddToDataKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebhooksIdWebhookLogs = os.getWebhooksIdWebhookLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
