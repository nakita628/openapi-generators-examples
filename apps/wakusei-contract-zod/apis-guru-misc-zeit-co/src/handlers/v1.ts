import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1IntegrationsWebhooks = os.getV1IntegrationsWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1IntegrationsWebhooks = os.postV1IntegrationsWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1IntegrationsWebhooksId = os.deleteV1IntegrationsWebhooksId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
