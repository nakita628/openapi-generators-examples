import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommitteeReport = os.getCommitteeReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeReportCongress = os.getCommitteeReportCongress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeReportCongressReportType = os.getCommitteeReportCongressReportType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeReportCongressReportTypeReportNumber =
  os.getCommitteeReportCongressReportTypeReportNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeReportCongressReportTypeReportNumberText =
  os.getCommitteeReportCongressReportTypeReportNumberText.handler(async ({ input }) => { throw new Error('Not implemented') })
