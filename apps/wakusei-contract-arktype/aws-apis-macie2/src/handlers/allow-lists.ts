import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAllowLists = os.getAllowLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAllowLists = os.postAllowLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAllowListsId = os.getAllowListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAllowListsId = os.putAllowListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAllowListsId = os.deleteAllowListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
