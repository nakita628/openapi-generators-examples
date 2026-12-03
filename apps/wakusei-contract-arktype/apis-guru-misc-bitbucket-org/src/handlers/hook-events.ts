import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHookEvents = os.getHookEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHookEventsSubjectType = os.getHookEventsSubjectType.handler(async ({ input }) => { throw new Error('Not implemented') })
