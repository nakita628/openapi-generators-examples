import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebhooksList = os.postWebhooksList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksAdd = os.postWebhooksAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksInfo = os.postWebhooksInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksUpdate = os.postWebhooksUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksDelete = os.postWebhooksDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
