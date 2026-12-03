import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooks = os.getWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksWebhookId = os.getWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksWebhookId = os.putWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksWebhookId = os.deleteWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksWebhookIdDisable = os.postWebhooksWebhookIdDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksWebhookIdEnable = os.postWebhooksWebhookIdEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
