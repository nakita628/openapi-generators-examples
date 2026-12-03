import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobs = os.getJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsId = os.getJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsIdCancel = os.postJobsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsIdPause = os.postJobsIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsIdResubmit = os.postJobsIdResubmit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsIdResume = os.postJobsIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsIdKey = os.getJobsIdKey.handler(async ({ input }) => { throw new Error('Not implemented') })
