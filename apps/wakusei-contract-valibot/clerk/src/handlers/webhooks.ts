import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebhooksSvix = os.postWebhooksSvix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksSvix = os.deleteWebhooksSvix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksSvixUrl = os.postWebhooksSvixUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
