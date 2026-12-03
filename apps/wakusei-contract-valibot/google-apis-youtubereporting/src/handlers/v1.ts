import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Jobs = os.getV1Jobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Jobs = os.postV1Jobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JobsJobId = os.getV1JobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1JobsJobId = os.deleteV1JobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JobsJobIdReports = os.getV1JobsJobIdReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JobsJobIdReportsReportId = os.getV1JobsJobIdReportsReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1MediaResourceName = os.getV1MediaResourceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReportTypes = os.getV1ReportTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
