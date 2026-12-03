import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getItems = os.getItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItems = os.postItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsId = os.getItemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putItemsId = os.putItemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteItemsId = os.deleteItemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
