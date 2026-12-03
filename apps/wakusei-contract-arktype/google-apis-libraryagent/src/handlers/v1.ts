import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Shelves = os.getV1Shelves.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameBorrow = os.postV1NameBorrow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameReturn = os.postV1NameReturn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentBooks = os.getV1ParentBooks.handler(async ({ input }) => { throw new Error('Not implemented') })
