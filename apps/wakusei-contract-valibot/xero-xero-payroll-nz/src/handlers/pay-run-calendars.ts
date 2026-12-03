import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayRunCalendars = os.getPayRunCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayRunCalendars = os.postPayRunCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPayRunCalendarsPayrollCalendarID = os.getPayRunCalendarsPayrollCalendarID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
