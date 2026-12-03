import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooksWebhookId = os.getWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksWebhookId = os.postWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksWebhookId = os.deleteWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
