import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobs = os.getJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobs = os.postJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsCount = os.getJobsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsId = os.getJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsId = os.postJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteJobsId = os.deleteJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsIdActivate = os.putJobsIdActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsIdStart = os.putJobsIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsIdStop = os.putJobsIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
