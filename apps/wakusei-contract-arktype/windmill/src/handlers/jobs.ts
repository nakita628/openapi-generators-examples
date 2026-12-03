import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobsDbClock = os.getJobsDbClock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsCompletedCountByTag = os.getJobsCompletedCountByTag.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
