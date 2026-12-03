import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollections = os.postCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionName = os.getCollectionsCollectionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollectionsCollectionName = os.deleteCollectionsCollectionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
