import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksId = os.getWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksId = os.putWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksId = os.deleteWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhooksIdField = os.getWebhooksIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
