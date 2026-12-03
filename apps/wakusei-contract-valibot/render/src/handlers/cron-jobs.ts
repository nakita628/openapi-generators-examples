import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCronJobsCronJobIdRuns = os.postCronJobsCronJobIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCronJobsCronJobIdRuns = os.deleteCronJobsCronJobIdRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
