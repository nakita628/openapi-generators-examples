import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHarvestJobs = os.getHarvestJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHarvestJobs = os.postHarvestJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHarvestJobsId = os.getHarvestJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
