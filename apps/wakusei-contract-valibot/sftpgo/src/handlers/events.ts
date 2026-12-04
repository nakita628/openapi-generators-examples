import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsFs = os.getEventsFs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsProvider = os.getEventsProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsLogs = os.getEventsLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
