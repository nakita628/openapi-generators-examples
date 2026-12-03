import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPublishBatch = os.getActionPublishBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPublishBatch = os.postActionPublishBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
