import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhook = os.getWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhook = os.postWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhookWebhookId = os.getWebhookWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhookWebhookId = os.putWebhookWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhookWebhookId = os.deleteWebhookWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
