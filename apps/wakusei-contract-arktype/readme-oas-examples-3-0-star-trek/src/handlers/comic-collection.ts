import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComicCollection = os.getComicCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComicCollectionSearch = os.getComicCollectionSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComicCollectionSearch = os.postComicCollectionSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
