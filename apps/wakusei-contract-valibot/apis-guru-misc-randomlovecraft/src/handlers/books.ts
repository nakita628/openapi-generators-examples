import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBooks = os.getBooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBooksIdSentences = os.getBooksIdSentences.handler(async ({ input }) => { throw new Error('Not implemented') })
