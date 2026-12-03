import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsV3 = os.getEventsV3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsV3Health = os.getEventsV3Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsV3Statuses = os.getEventsV3Statuses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsV3StatusesDeviceCounts = os.getEventsV3StatusesDeviceCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsV3Version = os.getEventsV3Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsV3TrackingId = os.getEventsV3TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
