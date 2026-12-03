import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBatchScrape = os.postBatchScrape.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBatchScrapeId = os.getBatchScrapeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBatchScrapeId = os.deleteBatchScrapeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBatchScrapeIdErrors = os.getBatchScrapeIdErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
