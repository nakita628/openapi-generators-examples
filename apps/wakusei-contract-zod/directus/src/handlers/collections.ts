import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollections = os.postCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsId = os.getCollectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollectionsId = os.deleteCollectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCollectionsId = os.patchCollectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
