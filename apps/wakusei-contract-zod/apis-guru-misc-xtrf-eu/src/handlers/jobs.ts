import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJobsJobId = os.getJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsJobIdDates = os.putJobsJobIdDates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobIdFiles = os.getJobsJobIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJobsJobIdFilesOutput = os.postJobsJobIdFilesOutput.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobsJobIdFilesFileId = os.getJobsJobIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsJobIdInstructions = os.putJobsJobIdInstructions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsJobIdStatus = os.putJobsJobIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putJobsJobIdVendor = os.putJobsJobIdVendor.handler(async ({ input }) => { throw new Error('Not implemented') })
