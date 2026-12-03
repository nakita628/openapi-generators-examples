import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocgenJobsJobId = os.getDocgenJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocgenJobs = os.getDocgenJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
