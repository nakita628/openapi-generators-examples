import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomerTimelineCustomEvents = os.getCustomerTimelineCustomEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomerTimelineCustomEvents = os.postCustomerTimelineCustomEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomerTimelineCustomEventsId = os.getCustomerTimelineCustomEventsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
