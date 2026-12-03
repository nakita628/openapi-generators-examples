import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueryJobs = os.getQueryJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryJobs = os.postQueryJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryJobsJobId = os.getQueryJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueryJobsJobId = os.deleteQueryJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
