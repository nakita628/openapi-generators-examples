import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsDataSeries = os.getEventsDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsList = os.getEventsList.handler(async ({ input }) => { throw new Error('Not implemented') })
