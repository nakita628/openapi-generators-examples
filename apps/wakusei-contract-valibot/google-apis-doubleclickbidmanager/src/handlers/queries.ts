import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueries = os.getQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueriesQueryIdReports = os.getQueriesQueryIdReports.handler(async ({ input }) => { throw new Error('Not implemented') })
