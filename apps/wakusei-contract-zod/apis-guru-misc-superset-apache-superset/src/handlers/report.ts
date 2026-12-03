import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReport = os.getReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReport = os.postReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReport = os.deleteReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportInfo = os.getReportInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportRelatedColumnName = os.getReportRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportPk = os.getReportPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReportPk = os.putReportPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportPk = os.deleteReportPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportPkLog = os.getReportPkLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportPkLogLogId = os.getReportPkLogLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
