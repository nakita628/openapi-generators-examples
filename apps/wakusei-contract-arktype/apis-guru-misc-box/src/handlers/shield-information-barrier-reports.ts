import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShieldInformationBarrierReports = os.getShieldInformationBarrierReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postShieldInformationBarrierReports = os.postShieldInformationBarrierReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShieldInformationBarrierReportsShieldInformationBarrierReportId =
  os.getShieldInformationBarrierReportsShieldInformationBarrierReportId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
