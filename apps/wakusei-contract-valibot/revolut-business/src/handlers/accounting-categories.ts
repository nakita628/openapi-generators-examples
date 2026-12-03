import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountingCategories = os.getAccountingCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountingCategories = os.postAccountingCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountingCategoriesAccountingCategoryId =
  os.getAccountingCategoriesAccountingCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountingCategoriesAccountingCategoryId =
  os.deleteAccountingCategoriesAccountingCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountingCategoriesAccountingCategoryId =
  os.patchAccountingCategoriesAccountingCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
