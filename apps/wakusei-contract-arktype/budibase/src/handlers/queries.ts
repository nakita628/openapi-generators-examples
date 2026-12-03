import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQueriesQueryId = os.postQueriesQueryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueriesSearch = os.postQueriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
