import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobsName = os.getJobsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteJobsName = os.deleteJobsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsNameJobRunRunId = os.getJobsNameJobRunRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsNameJobRuns = os.getJobsNameJobRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobs = os.getJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsNameStartJobRun = os.postJobsNameStartJobRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsNameJobRunRunIdStopJobRun = os.postJobsNameJobRunRunIdStopJobRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
