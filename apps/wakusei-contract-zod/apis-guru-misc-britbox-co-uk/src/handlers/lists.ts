import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLists = os.getLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsId = os.getListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
