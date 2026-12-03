import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvents = os.getEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEvents = os.deleteEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsEventId = os.getEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventsEventId = os.deleteEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
