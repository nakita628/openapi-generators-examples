import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsEventTriggers = os.getEventsEventTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsEventTriggers = os.postEventsEventTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsEventTriggersId = os.getEventsEventTriggersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEventsEventTriggersId = os.putEventsEventTriggersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventsEventTriggersId = os.deleteEventsEventTriggersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
