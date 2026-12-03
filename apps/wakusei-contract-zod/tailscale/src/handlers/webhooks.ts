import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebhooksEndpointId = os.getWebhooksEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebhooksEndpointId = os.deleteWebhooksEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWebhooksEndpointId = os.patchWebhooksEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebhooksEndpointIdTest = os.postWebhooksEndpointIdTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebhooksEndpointIdRotate = os.postWebhooksEndpointIdRotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
