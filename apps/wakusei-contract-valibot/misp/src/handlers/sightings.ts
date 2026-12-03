import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSightingsIndexEventId = os.getSightingsIndexEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSightingsAdd = os.postSightingsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSightingsAddAttributeId = os.postSightingsAddAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSightingsDeleteSightingId = os.postSightingsDeleteSightingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
