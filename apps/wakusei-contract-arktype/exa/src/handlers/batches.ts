import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBatches = os.getBatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBatches = os.postBatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBatchesId = os.getBatchesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBatchesId = os.deleteBatchesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBatchesIdCancel = os.postBatchesIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
