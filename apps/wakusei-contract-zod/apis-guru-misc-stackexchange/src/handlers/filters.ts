import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFiltersCreate = os.getFiltersCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFiltersFilters = os.getFiltersFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
