import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV4ReportsBatchGet = os.postV4ReportsBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4UserActivitySearch = os.postV4UserActivitySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
