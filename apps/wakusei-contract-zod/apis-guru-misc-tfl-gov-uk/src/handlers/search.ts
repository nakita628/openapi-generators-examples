import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearch = os.getSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchBusSchedules = os.getSearchBusSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchMetaCategories = os.getSearchMetaCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchMetaSearchProviders = os.getSearchMetaSearchProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchMetaSorts = os.getSearchMetaSorts.handler(async ({ input }) => { throw new Error('Not implemented') })
