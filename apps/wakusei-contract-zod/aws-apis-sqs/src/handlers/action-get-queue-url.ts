import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetQueueUrl = os.getActionGetQueueUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetQueueUrl = os.postActionGetQueueUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
