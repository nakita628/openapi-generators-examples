import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postJobs = os.postJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobId = os.getJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchJobsJobId = os.patchJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsList = os.postJobsList.handler(async ({ input }) => { throw new Error('Not implemented') })
