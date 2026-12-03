import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInstitutionsGet = os.postInstitutionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstitutionsSearch = os.postInstitutionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstitutionsGetById = os.postInstitutionsGetById.handler(async ({ input }) => { throw new Error('Not implemented') })
