import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecipes = os.getRecipes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipesRandom = os.getRecipesRandom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipesRaves = os.getRecipesRaves.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipesRecentviews = os.getRecipesRecentviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipesTop25random = os.getRecipesTop25random.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipesId = os.getRecipesId.handler(async ({ input }) => { throw new Error('Not implemented') })
