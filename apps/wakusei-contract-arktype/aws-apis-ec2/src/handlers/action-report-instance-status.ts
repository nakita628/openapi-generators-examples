import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReportInstanceStatus = os.getActionReportInstanceStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionReportInstanceStatus = os.postActionReportInstanceStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
