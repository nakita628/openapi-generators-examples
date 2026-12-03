import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrawlId = os.getCrawlId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrawlId = os.deleteCrawlId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrawlIdErrors = os.getCrawlIdErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrawl = os.postCrawl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrawlParamsPreview = os.postCrawlParamsPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrawlActive = os.getCrawlActive.handler(async ({ input }) => { throw new Error('Not implemented') })
