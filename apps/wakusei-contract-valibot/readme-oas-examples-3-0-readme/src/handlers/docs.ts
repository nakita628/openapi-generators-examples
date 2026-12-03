import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocsSlug = os.getDocsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDocsSlug = os.putDocsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocsSlug = os.deleteDocsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocsSlugProduction = os.getDocsSlugProduction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocs = os.postDocs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocsSearch = os.postDocsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
