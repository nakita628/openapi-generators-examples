import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArticles = os.getArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postArticlesSearch = os.postArticlesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticlesArticleId = os.getArticlesArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticlesArticleIdFiles = os.getArticlesArticleIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticlesArticleIdFilesFileId = os.getArticlesArticleIdFilesFileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticlesArticleIdVersions = os.getArticlesArticleIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticlesArticleIdVersionsVNumber = os.getArticlesArticleIdVersionsVNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticlesArticleIdVersionsVNumberConfidentiality =
  os.getArticlesArticleIdVersionsVNumberConfidentiality.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticlesArticleIdVersionsVNumberEmbargo =
  os.getArticlesArticleIdVersionsVNumberEmbargo.handler(async ({ input }) => { throw new Error('Not implemented') })
