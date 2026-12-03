import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchV1Fields = os.getSearchV1Fields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchV1Organic = os.getSearchV1Organic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchV1Scrape = os.getSearchV1Scrape.handler(async ({ input }) => { throw new Error('Not implemented') })
