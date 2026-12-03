import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1NotificationsWebhooks = os.getV1NotificationsWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NotificationsWebhooks = os.postV1NotificationsWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NotificationsWebhooksWebhookId = os.getV1NotificationsWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1NotificationsWebhooksWebhookId =
  os.deleteV1NotificationsWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1NotificationsWebhooksWebhookId =
  os.patchV1NotificationsWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NotificationsWebhooksWebhookIdEventTypes =
  os.getV1NotificationsWebhooksWebhookIdEventTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NotificationsWebhooksLookup = os.getV1NotificationsWebhooksLookup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NotificationsWebhooksLookup = os.postV1NotificationsWebhooksLookup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NotificationsWebhooksLookupWebhookLookupId =
  os.getV1NotificationsWebhooksLookupWebhookLookupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1NotificationsWebhooksLookupWebhookLookupId =
  os.deleteV1NotificationsWebhooksLookupWebhookLookupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NotificationsVerifyWebhookSignature =
  os.postV1NotificationsVerifyWebhookSignature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NotificationsWebhooksEventTypes = os.getV1NotificationsWebhooksEventTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NotificationsWebhooksEvents = os.getV1NotificationsWebhooksEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NotificationsWebhooksEventsEventId =
  os.getV1NotificationsWebhooksEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NotificationsWebhooksEventsEventIdResend =
  os.postV1NotificationsWebhooksEventsEventIdResend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NotificationsSimulateEvent = os.postV1NotificationsSimulateEvent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
