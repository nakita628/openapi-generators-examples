import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCatalogItemCatalogItemId = os.getCatalogItemCatalogItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogItems = os.getCatalogItems.handler(async ({ input }) => { throw new Error('Not implemented') })
