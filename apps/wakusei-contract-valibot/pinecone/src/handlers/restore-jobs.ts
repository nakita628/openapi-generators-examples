import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRestoreJobs = os.getRestoreJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRestoreJobsJobId = os.getRestoreJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
