import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCollectionsAdd = os.postCollectionsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsEditCollectionId = os.postCollectionsEditCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollectionsDeleteCollectionId = os.deleteCollectionsDeleteCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCollectionsViewCollectionId = os.getCollectionsViewCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCollectionsIndexFilter = os.postCollectionsIndexFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
