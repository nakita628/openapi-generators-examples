import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLists = os.getLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLists = os.postLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsListId = os.getListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsListId = os.putListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteListsListId = os.deleteListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
