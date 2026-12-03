import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationListJobsActionListJobs = os.getOperationListJobsActionListJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOperationListJobsActionListJobs = os.postOperationListJobsActionListJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
