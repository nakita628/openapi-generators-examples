import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobs = os.getJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsPoll = os.getJobsPoll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobId = os.getJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsJobIdStatus = os.postJobsJobIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
