import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategoriesSlug = os.getCategoriesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesSlugDocs = os.getCategoriesSlugDocs.handler(async ({ input }) => { throw new Error('Not implemented') })
