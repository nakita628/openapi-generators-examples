import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Events = os.getV1Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EventsInternalID = os.getV1EventsInternalID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EventsInternalIDRuns = os.getV1EventsInternalIDRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RunsRunID = os.getV1RunsRunID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1RunsRunID = os.deleteV1RunsRunID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RunsRunIDJobs = os.getV1RunsRunIDJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Signals = os.postV1Signals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Cancellations = os.getV1Cancellations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Cancellations = os.postV1Cancellations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1CancellationsId = os.deleteV1CancellationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Webhooks = os.getV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Webhooks = os.postV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WebhooksId = os.getV1WebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1WebhooksId = os.putV1WebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1WebhooksId = os.deleteV1WebhooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
