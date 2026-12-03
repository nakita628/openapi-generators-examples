import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBookCollection = os.getBookCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookCollectionSearch = os.getBookCollectionSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookCollectionSearch = os.postBookCollectionSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
