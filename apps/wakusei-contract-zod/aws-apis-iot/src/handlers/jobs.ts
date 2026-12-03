import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postJobsJobIdTargets = os.postJobsJobIdTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsJobIdCancel = os.putJobsJobIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobId = os.getJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsJobId = os.putJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteJobsJobId = os.deleteJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchJobsJobId = os.patchJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobIdJobDocument = os.getJobsJobIdJobDocument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobIdThings = os.getJobsJobIdThings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobs = os.getJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
