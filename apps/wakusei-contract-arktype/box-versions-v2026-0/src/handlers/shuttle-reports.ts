import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShuttleReports = os.getShuttleReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShuttleReports = os.postShuttleReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShuttleReportsShuttleReportId = os.getShuttleReportsShuttleReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
