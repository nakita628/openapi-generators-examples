import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListListId = os.getListListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListListIdArticles = os.getListListIdArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListListIdResponses = os.getListListIdResponses.handler(async ({ input }) => { throw new Error('Not implemented') })
