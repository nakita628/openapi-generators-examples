import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getItemsCollection = os.getItemsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemsCollection = os.postItemsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteItemsCollection = os.deleteItemsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchItemsCollection = os.patchItemsCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsCollectionId = os.getItemsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteItemsCollectionId = os.deleteItemsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchItemsCollectionId = os.patchItemsCollectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
