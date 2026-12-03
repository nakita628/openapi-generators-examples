import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLeaveApplications = os.getLeaveApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLeaveApplications = os.postLeaveApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaveApplicationsV2 = os.getLeaveApplicationsV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLeaveApplicationsLeaveApplicationID =
  os.getLeaveApplicationsLeaveApplicationID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLeaveApplicationsLeaveApplicationID =
  os.postLeaveApplicationsLeaveApplicationID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLeaveApplicationsLeaveApplicationIDApprove =
  os.postLeaveApplicationsLeaveApplicationIDApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLeaveApplicationsLeaveApplicationIDReject =
  os.postLeaveApplicationsLeaveApplicationIDReject.handler(async ({ input }) => { throw new Error('Not implemented') })
