import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSigningJobsJobId = os.getSigningJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSigningJobs = os.getSigningJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSigningJobs = os.postSigningJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSigningJobsJobIdRevoke = os.putSigningJobsJobIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
