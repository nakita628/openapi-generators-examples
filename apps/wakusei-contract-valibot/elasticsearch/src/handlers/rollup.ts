import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRollupJobId = os.getRollupJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRollupJobId = os.putRollupJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRollupJobId = os.deleteRollupJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRollupJob = os.getRollupJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRollupDataId = os.getRollupDataId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRollupData = os.getRollupData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRollupJobIdStart = os.postRollupJobIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRollupJobIdStop = os.postRollupJobIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
