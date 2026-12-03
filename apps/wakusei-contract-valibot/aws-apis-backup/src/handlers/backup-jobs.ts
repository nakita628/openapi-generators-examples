import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBackupJobsBackupJobId = os.getBackupJobsBackupJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBackupJobsBackupJobId = os.postBackupJobsBackupJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBackupJobs = os.getBackupJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBackupJobs = os.putBackupJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
