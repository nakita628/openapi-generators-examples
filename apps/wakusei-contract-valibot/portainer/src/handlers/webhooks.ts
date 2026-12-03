import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooks = os.getWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooks = os.postWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksId = os.postWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebhooksId = os.putWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksId = os.deleteWebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
