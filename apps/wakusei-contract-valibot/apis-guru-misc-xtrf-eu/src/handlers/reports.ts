import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReportsExportXml = os.postReportsExportXml.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsImportXml = os.postReportsImportXml.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteReportsReportId = os.deleteReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportsReportIdDuplicate = os.postReportsReportIdDuplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putReportsReportIdPreferred = os.putReportsReportIdPreferred.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsReportIdResultCsv = os.getReportsReportIdResultCsv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportsReportIdResultPrinterFriendly =
  os.getReportsReportIdResultPrinterFriendly.handler(async ({ input }) => { throw new Error('Not implemented') })
