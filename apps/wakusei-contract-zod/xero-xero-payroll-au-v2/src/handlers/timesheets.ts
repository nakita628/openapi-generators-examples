import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimesheets = os.getTimesheets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimesheets = os.postTimesheets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimesheetsTimesheetID = os.getTimesheetsTimesheetID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTimesheetsTimesheetID = os.deleteTimesheetsTimesheetID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTimesheetsTimesheetIDLines = os.postTimesheetsTimesheetIDLines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTimesheetsTimesheetIDApprove = os.postTimesheetsTimesheetIDApprove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTimesheetsTimesheetIDRevertToDraft =
  os.postTimesheetsTimesheetIDRevertToDraft.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTimesheetsTimesheetIDLinesTimesheetLineID =
  os.putTimesheetsTimesheetIDLinesTimesheetLineID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTimesheetsTimesheetIDLinesTimesheetLineID =
  os.deleteTimesheetsTimesheetIDLinesTimesheetLineID.handler(async ({ input }) => { throw new Error('Not implemented') })
