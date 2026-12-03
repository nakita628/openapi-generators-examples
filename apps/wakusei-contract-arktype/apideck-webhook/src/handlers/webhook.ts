import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhookLogs = os.getWebhookLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookWIdServiceId = os.postWebhookWIdServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhookWebhooks = os.getWebhookWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookWebhooks = os.postWebhookWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhookWebhooksId = os.getWebhookWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhookWebhooksId = os.deleteWebhookWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWebhookWebhooksId = os.patchWebhookWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookWebhooksIdExecuteServiceId =
  os.postWebhookWebhooksIdExecuteServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookWebhooksIdXServiceId = os.postWebhookWebhooksIdXServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
