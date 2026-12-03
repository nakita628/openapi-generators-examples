import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTaxonomyAttractions = os.postTaxonomyAttractions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxonomyCategories = os.getTaxonomyCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxonomyDestinations = os.getTaxonomyDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
