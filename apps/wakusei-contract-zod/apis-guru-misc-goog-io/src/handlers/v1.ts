import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1CrawlQuery = os.getV1CrawlQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ImagesQuery = os.getV1ImagesQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NewsQuery = os.getV1NewsQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SearchQuery = os.getV1SearchQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Serp = os.postV1Serp.handler(async ({ input }) => { throw new Error('Not implemented') })
