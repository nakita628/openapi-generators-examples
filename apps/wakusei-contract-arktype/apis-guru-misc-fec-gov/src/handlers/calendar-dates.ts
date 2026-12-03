import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCalendarDates = os.getCalendarDates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCalendarDatesExport = os.getCalendarDatesExport.handler(async ({ input }) => { throw new Error('Not implemented') })
