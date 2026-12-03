import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListsBestSellersHistoryJson = os.getListsBestSellersHistoryJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListsNamesFormat = os.getListsNamesFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsOverviewFormat = os.getListsOverviewFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsDateListJson = os.getListsDateListJson.handler(async ({ input }) => { throw new Error('Not implemented') })
