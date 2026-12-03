import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollections = os.postCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollection = os.getCollectionsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCollectionsCollection = os.putCollectionsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollectionsCollection = os.deleteCollectionsCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollectionsCollectionScores = os.getCollectionsCollectionScores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCollectionsCollectionScoresScore = os.putCollectionsCollectionScoresScore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollectionsCollectionScoresScore =
  os.deleteCollectionsCollectionScoresScore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsCollectionUntrash = os.postCollectionsCollectionUntrash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
