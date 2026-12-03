import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimesheets = os.getTimesheets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimesheets = os.postTimesheets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimesheetsTimesheetID = os.getTimesheetsTimesheetID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimesheetsTimesheetID = os.postTimesheetsTimesheetID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
