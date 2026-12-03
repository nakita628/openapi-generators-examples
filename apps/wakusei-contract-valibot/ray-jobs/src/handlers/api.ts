import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiVersion = os.getApiVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiJobs = os.getApiJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiJobs = os.postApiJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiJobsSubmissionId = os.getApiJobsSubmissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiJobsSubmissionId = os.deleteApiJobsSubmissionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiJobsSubmissionIdStop = os.postApiJobsSubmissionIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiJobsSubmissionIdLogs = os.getApiJobsSubmissionIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiJobsSubmissionIdLogsTail = os.getApiJobsSubmissionIdLogsTail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
