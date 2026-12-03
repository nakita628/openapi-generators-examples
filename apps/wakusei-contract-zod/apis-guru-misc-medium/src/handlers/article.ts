import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArticleArticleId = os.getArticleArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticleArticleIdContent = os.getArticleArticleIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticleArticleIdFans = os.getArticleArticleIdFans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticleArticleIdMarkdown = os.getArticleArticleIdMarkdown.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticleArticleIdRelated = os.getArticleArticleIdRelated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getArticleArticleIdResponses = os.getArticleArticleIdResponses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
