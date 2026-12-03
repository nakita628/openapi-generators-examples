import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchArticlesQueryQuery = os.getSearchArticlesQueryQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchListsQueryQuery = os.getSearchListsQueryQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPublicationsQueryQuery = os.getSearchPublicationsQueryQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchTagsQueryQuery = os.getSearchTagsQueryQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchUsersQueryQuery = os.getSearchUsersQueryQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
