import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBookletsBookletId = os.getBookletsBookletId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBookletsBookletId = os.deleteBookletsBookletId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooklets = os.getBooklets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBooklets = os.postBooklets.handler(async ({ input }) => { throw new Error('Not implemented') })
