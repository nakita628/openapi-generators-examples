import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putJobJobArnCancel = os.putJobJobArnCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJob = os.postJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJobJobArn = os.getJobJobArn.handler(async ({ input }) => { throw new Error('Not implemented') })
