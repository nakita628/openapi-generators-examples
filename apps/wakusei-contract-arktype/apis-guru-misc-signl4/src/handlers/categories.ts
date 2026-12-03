import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategoriesImages = os.getCategoriesImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesTeamId = os.getCategoriesTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCategoriesTeamId = os.postCategoriesTeamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesTeamIdMetrics = os.getCategoriesTeamIdMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesTeamIdCategoryId = os.getCategoriesTeamIdCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCategoriesTeamIdCategoryId = os.putCategoriesTeamIdCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCategoriesTeamIdCategoryId = os.deleteCategoriesTeamIdCategoryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesTeamIdCategoryIdMetrics = os.getCategoriesTeamIdCategoryIdMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCategoriesTeamIdCategoryIdSubscriptions =
  os.getCategoriesTeamIdCategoryIdSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCategoriesTeamIdCategoryIdSubscriptions =
  os.postCategoriesTeamIdCategoryIdSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
