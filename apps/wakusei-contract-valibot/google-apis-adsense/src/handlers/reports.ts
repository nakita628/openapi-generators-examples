import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReports = os.getReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsSaved = os.getReportsSaved.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsSavedReportId = os.getReportsSavedReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
