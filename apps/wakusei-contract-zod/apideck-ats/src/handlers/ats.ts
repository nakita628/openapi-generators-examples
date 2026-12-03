import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAtsApplicants = os.getAtsApplicants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAtsApplicants = os.postAtsApplicants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAtsApplicantsId = os.getAtsApplicantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAtsJobs = os.getAtsJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAtsJobsId = os.getAtsJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
