import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBulkEventsRetry = os.getBulkEventsRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBulkEventsRetry = os.postBulkEventsRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBulkEventsRetryPlan = os.getBulkEventsRetryPlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBulkEventsRetryId = os.getBulkEventsRetryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBulkEventsRetryIdCancel = os.postBulkEventsRetryIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBulkIgnoredEventsRetry = os.getBulkIgnoredEventsRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBulkIgnoredEventsRetry = os.postBulkIgnoredEventsRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBulkIgnoredEventsRetryPlan = os.getBulkIgnoredEventsRetryPlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBulkIgnoredEventsRetryId = os.getBulkIgnoredEventsRetryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBulkIgnoredEventsRetryIdCancel = os.postBulkIgnoredEventsRetryIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBulkRequestsRetry = os.getBulkRequestsRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBulkRequestsRetry = os.postBulkRequestsRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBulkRequestsRetryPlan = os.getBulkRequestsRetryPlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBulkRequestsRetryId = os.getBulkRequestsRetryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBulkRequestsRetryIdCancel = os.postBulkRequestsRetryIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
