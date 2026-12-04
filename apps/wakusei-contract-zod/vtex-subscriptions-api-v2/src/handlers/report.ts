import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportReportStatusReportId = os.getReportReportStatusReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportSubscriptionsByDate = os.getReportSubscriptionsByDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportSubscriptionsByStatus = os.getReportSubscriptionsByStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportSubscriptionsOrderByDate = os.getReportSubscriptionsOrderByDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportSubscriptionsScheduled = os.getReportSubscriptionsScheduled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportSubscriptionsUpdated = os.getReportSubscriptionsUpdated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
