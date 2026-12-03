import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBatch = os.getBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBatch = os.postBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBatchId = os.getBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBatchId = os.deleteBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
