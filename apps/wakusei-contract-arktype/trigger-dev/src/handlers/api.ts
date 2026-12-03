import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiV1Events = os.postApiV1Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV3Batches = os.postApiV3Batches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV3BatchesBatchIdItems = os.postApiV3BatchesBatchIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
