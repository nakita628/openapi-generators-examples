import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimesheetApprovalStatusesTimesheetApprovalStatusGid =
  os.getTimesheetApprovalStatusesTimesheetApprovalStatusGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTimesheetApprovalStatusesTimesheetApprovalStatusGid =
  os.putTimesheetApprovalStatusesTimesheetApprovalStatusGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimesheetApprovalStatuses = os.getTimesheetApprovalStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTimesheetApprovalStatuses = os.postTimesheetApprovalStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
