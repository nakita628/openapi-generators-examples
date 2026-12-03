import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCollections = os.postCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsCollectionIdItems = os.postCollectionsCollectionIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollectionsCollectionIdItems = os.deleteCollectionsCollectionIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
