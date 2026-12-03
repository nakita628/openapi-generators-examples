import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourceCollectionsResourceCollectionType =
  os.getResourceCollectionsResourceCollectionType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putResourceCollections = os.putResourceCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
