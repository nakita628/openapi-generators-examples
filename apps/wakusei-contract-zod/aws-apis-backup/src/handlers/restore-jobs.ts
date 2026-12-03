import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRestoreJobsRestoreJobId = os.getRestoreJobsRestoreJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRestoreJobs = os.getRestoreJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRestoreJobs = os.putRestoreJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
