import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSpecies = os.getSpecies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSpeciesSearch = os.getSpeciesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSpeciesSearch = os.postSpeciesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
