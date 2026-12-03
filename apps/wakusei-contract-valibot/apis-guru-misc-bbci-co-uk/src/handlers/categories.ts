import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategories = os.getCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesCategory = os.getCategoriesCategory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesCategoryEpisodes = os.getCategoriesCategoryEpisodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesCategoryHighlights = os.getCategoriesCategoryHighlights.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesCategoryProgrammes = os.getCategoriesCategoryProgrammes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
