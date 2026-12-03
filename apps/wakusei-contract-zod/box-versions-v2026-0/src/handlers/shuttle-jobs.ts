import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShuttleJobs = os.getShuttleJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShuttleJobs = os.postShuttleJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShuttleJobsShuttleJobId = os.getShuttleJobsShuttleJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putShuttleJobsShuttleJobId = os.putShuttleJobsShuttleJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteShuttleJobsShuttleJobId = os.deleteShuttleJobsShuttleJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postShuttleJobsShuttleJobIdStart = os.postShuttleJobsShuttleJobIdStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postShuttleJobsShuttleJobIdStop = os.postShuttleJobsShuttleJobIdStop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postShuttleJobsShuttleJobIdPrepareMigration =
  os.postShuttleJobsShuttleJobIdPrepareMigration.handler(async ({ input }) => { throw new Error('Not implemented') })
