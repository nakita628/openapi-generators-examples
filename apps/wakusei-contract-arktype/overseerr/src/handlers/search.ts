import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearch = os.getSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchKeyword = os.getSearchKeyword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchCompany = os.getSearchCompany.handler(async ({ input }) => { throw new Error('Not implemented') })
