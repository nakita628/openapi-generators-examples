import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRecipesNameBatchDeleteRecipeVersion =
  os.postRecipesNameBatchDeleteRecipeVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipes = os.getRecipes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipes = os.postRecipes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRecipesNameRecipeVersionRecipeVersion =
  os.deleteRecipesNameRecipeVersionRecipeVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipesName = os.getRecipesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipesName = os.putRecipesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipesNamePublishRecipe = os.postRecipesNamePublishRecipe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
