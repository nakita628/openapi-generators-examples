import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExternalEvents = os.getExternalEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExternalEvents = os.postExternalEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalEventsId = os.getExternalEventsId.handler(async ({ input }) => { throw new Error('Not implemented') })
