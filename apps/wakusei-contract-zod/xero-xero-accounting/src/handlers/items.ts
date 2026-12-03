import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getItems = os.getItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItems = os.postItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putItems = os.putItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsItemID = os.getItemsItemID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemsItemID = os.postItemsItemID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteItemsItemID = os.deleteItemsItemID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsItemIDHistory = os.getItemsItemIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putItemsItemIDHistory = os.putItemsItemIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
