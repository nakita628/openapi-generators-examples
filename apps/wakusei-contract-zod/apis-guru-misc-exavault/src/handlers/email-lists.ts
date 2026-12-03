import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmailLists = os.getEmailLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailLists = os.postEmailLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailListsId = os.getEmailListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEmailListsId = os.deleteEmailListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEmailListsId = os.patchEmailListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
