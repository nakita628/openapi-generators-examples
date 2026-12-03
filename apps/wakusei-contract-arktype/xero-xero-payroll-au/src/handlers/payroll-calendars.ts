import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayrollCalendars = os.getPayrollCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayrollCalendars = os.postPayrollCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPayrollCalendarsPayrollCalendarID = os.getPayrollCalendarsPayrollCalendarID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
