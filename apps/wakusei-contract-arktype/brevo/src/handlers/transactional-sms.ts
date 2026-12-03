import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransactionalSMSSend = os.postTransactionalSMSSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionalSMSSms = os.postTransactionalSMSSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionalSMSStatisticsAggregatedReport =
  os.getTransactionalSMSStatisticsAggregatedReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionalSMSStatisticsEvents = os.getTransactionalSMSStatisticsEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransactionalSMSStatisticsReports = os.getTransactionalSMSStatisticsReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTransactionalSMSTemplates = os.getTransactionalSMSTemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
