import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollections = os.postCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsForkCollectionUid = os.postCollectionsForkCollectionUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCollectionsMerge = os.postCollectionsMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionUid = os.getCollectionsCollectionUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCollectionsCollectionUid = os.putCollectionsCollectionUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollectionsCollectionUid = os.deleteCollectionsCollectionUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
