import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearch = os.getSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchAdvanced = os.getSearchAdvanced.handler(async ({ input }) => { throw new Error('Not implemented') })
