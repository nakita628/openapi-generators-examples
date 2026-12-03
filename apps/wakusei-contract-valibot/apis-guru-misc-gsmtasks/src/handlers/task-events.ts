import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskEvents = os.getTaskEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskEventsId = os.getTaskEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
