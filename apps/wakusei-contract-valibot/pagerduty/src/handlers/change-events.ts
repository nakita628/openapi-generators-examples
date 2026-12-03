import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChangeEvents = os.getChangeEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChangeEvents = os.postChangeEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChangeEventsId = os.getChangeEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChangeEventsId = os.putChangeEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
