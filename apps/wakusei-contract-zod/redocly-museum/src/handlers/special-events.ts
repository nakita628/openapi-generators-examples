import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpecialEvents = os.getSpecialEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpecialEvents = os.postSpecialEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpecialEventsEventId = os.getSpecialEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSpecialEventsEventId = os.deleteSpecialEventsEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSpecialEventsEventId = os.patchSpecialEventsEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
