import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionIdItems = os.getCollectionsCollectionIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollectionsCollectionId = os.getCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
