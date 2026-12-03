import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaxonomies = os.getTaxonomies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxonomiesTaxonomyId = os.getTaxonomiesTaxonomyId.handler(async ({ input }) => { throw new Error('Not implemented') })
