import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhookDeliveries = os.getWebhookDeliveries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhookDeliveriesId = os.getWebhookDeliveriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
