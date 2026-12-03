import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCopyJobsCopyJobId = os.getCopyJobsCopyJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCopyJobs = os.getCopyJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCopyJobs = os.putCopyJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
