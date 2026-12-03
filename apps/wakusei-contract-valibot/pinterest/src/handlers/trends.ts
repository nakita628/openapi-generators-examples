import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrendsEditorialArticles = os.getTrendsEditorialArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrendsKeywordsRegionTopTrendType = os.getTrendsKeywordsRegionTopTrendType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrendsProductCategoriesDetails = os.getTrendsProductCategoriesDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrendsProductCategoriesTrending = os.getTrendsProductCategoriesTrending.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrendsTopicsFeatured = os.getTrendsTopicsFeatured.handler(async ({ input }) => { throw new Error('Not implemented') })
