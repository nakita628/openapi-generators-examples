import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBook = os.getBook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookSearch = os.getBookSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookSearch = os.postBookSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
