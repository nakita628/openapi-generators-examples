import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFilters = os.getFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFiltersEndpoint = os.getFiltersEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
