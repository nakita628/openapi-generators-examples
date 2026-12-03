import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsSandboxesSandboxID = os.getEventsSandboxesSandboxID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsSandboxes = os.getEventsSandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsWebhooks = os.getEventsWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsWebhooks = os.postEventsWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsWebhooksWebhookID = os.getEventsWebhooksWebhookID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEventsWebhooksWebhookID = os.deleteEventsWebhooksWebhookID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEventsWebhooksWebhookID = os.patchEventsWebhooksWebhookID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsWebhooksWebhookIDDeliveries = os.getEventsWebhooksWebhookIDDeliveries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsWebhooksWebhookIDStats = os.getEventsWebhooksWebhookIDStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
