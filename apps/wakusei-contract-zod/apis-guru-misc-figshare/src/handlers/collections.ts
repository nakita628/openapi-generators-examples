import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsSearch = os.postCollectionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionId = os.getCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollectionsCollectionIdArticles = os.getCollectionsCollectionIdArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollectionsCollectionIdVersions = os.getCollectionsCollectionIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollectionsCollectionIdVersionsVersionId =
  os.getCollectionsCollectionIdVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
