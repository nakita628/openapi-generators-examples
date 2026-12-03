import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategories = os.getCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCategories = os.postCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesSlug = os.getCategoriesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCategoriesSlug = os.putCategoriesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCategoriesSlug = os.deleteCategoriesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesSlugDocs = os.getCategoriesSlugDocs.handler(async ({ input }) => { throw new Error('Not implemented') })
