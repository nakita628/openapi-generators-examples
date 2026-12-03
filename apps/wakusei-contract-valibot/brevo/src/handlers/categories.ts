import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategories = os.getCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCategories = os.postCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCategoriesBatch = os.postCategoriesBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesId = os.getCategoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
