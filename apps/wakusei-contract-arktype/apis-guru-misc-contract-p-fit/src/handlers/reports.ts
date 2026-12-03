import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReports = os.getReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReports = os.postReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsGenerate = os.postReportsGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportsReportId = os.getReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsReportId = os.deleteReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchReportsReportId = os.patchReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsReportIdGenerate = os.postReportsReportIdGenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
