import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategories = os.getCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesFlat = os.getCategoriesFlat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesTaxonomy = os.getCategoriesTaxonomy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesProductTypeCategory = os.getCategoriesProductTypeCategory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesUuid = os.getCategoriesUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
