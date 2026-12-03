import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postJobsJobIdCancel = os.postJobsJobIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobId = os.getJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
