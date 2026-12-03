import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCompany = os.getCompany.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCompanySearch = os.getCompanySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCompanySearch = os.postCompanySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
