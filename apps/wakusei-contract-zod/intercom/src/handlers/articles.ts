import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArticles = os.getArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postArticles = os.postArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticlesArticleId = os.getArticlesArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putArticlesArticleId = os.putArticlesArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteArticlesArticleId = os.deleteArticlesArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticlesIdDraft = os.getArticlesIdDraft.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putArticlesIdDraft = os.putArticlesIdDraft.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postArticlesIdDraftPublish = os.postArticlesIdDraftPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postArticlesArticleIdTags = os.postArticlesArticleIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteArticlesArticleIdTagsId = os.deleteArticlesArticleIdTagsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticlesArticleIdVersions = os.getArticlesArticleIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticlesArticleIdVersionsId = os.getArticlesArticleIdVersionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticlesSearch = os.getArticlesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
