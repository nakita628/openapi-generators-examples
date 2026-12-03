import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShuttleRuns = os.getShuttleRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShuttleRunsShuttleRunId = os.getShuttleRunsShuttleRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
