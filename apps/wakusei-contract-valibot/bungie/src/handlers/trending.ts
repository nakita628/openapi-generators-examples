import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrendingCategories = os.getTrendingCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrendingCategoriesCategoryIdPageNumber =
  os.getTrendingCategoriesCategoryIdPageNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrendingDetailsTrendingEntryTypeIdentifier =
  os.getTrendingDetailsTrendingEntryTypeIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
