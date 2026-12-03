import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooks = os.getWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksWebhookGid = os.getWebhooksWebhookGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksWebhookGid = os.putWebhooksWebhookGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksWebhookGid = os.deleteWebhooksWebhookGid.handler(async ({ input }) => { throw new Error('Not implemented') })
