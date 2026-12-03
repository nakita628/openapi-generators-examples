import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhookEndpoints = os.getWebhookEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhookEndpoints = os.postWebhookEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebhookEndpointsLagoId = os.getWebhookEndpointsLagoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebhookEndpointsLagoId = os.putWebhookEndpointsLagoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebhookEndpointsLagoId = os.deleteWebhookEndpointsLagoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
