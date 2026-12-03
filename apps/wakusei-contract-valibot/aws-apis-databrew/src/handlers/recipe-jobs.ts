import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRecipeJobs = os.postRecipeJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipeJobsName = os.putRecipeJobsName.handler(async ({ input }) => { throw new Error('Not implemented') })
