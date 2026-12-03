import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInternalArticles = os.getInternalArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInternalArticles = os.postInternalArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternalArticlesInternalArticleId = os.getInternalArticlesInternalArticleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInternalArticlesInternalArticleId = os.putInternalArticlesInternalArticleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInternalArticlesInternalArticleId =
  os.deleteInternalArticlesInternalArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInternalArticlesInternalArticleIdTags =
  os.postInternalArticlesInternalArticleIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInternalArticlesInternalArticleIdTagsId =
  os.deleteInternalArticlesInternalArticleIdTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInternalArticlesSearch = os.getInternalArticlesSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
