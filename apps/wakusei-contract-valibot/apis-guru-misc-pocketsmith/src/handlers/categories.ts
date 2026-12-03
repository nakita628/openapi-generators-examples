import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategoriesId = os.getCategoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCategoriesId = os.putCategoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCategoriesId = os.deleteCategoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCategoriesIdCategoryRules = os.postCategoriesIdCategoryRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesIdTransactions = os.getCategoriesIdTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
