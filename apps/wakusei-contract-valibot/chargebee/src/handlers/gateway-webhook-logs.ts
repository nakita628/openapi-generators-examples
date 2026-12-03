import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGatewayWebhookLogsGatewayWebhookLogWebhookId =
  os.getGatewayWebhookLogsGatewayWebhookLogWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGatewayWebhookLogs = os.getGatewayWebhookLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
