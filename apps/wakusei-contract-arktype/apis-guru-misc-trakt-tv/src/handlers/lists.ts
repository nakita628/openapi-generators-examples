import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListsPopular = os.getListsPopular.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsTrending = os.getListsTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsId = os.getListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdCommentsSort = os.getListsIdCommentsSort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdItemsType = os.getListsIdItemsType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdLikes = os.getListsIdLikes.handler(async ({ input }) => { throw new Error('Not implemented') })
