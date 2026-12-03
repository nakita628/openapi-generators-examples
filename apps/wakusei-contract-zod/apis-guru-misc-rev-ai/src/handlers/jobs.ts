import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobs = os.getJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobs = os.postJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsId = os.getJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteJobsId = os.deleteJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsIdCaptions = os.getJobsIdCaptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsIdTranscript = os.getJobsIdTranscript.handler(async ({ input }) => { throw new Error('Not implemented') })
