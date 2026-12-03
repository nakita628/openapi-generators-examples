import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvents = os.getEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEvents = os.postEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsSend = os.postEventsSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsIdentifier = os.getEventsIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventsIdentifier = os.deleteEventsIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEventsIdentifier = os.patchEventsIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
