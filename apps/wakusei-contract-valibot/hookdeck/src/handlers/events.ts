import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvents = os.getEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsId = os.getEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsIdRawBody = os.getEventsIdRawBody.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsIdRetry = os.postEventsIdRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEventsIdMute = os.putEventsIdMute.handler(async ({ input }) => { throw new Error('Not implemented') })
