import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNegativeKeyword = os.getNegativeKeyword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNegativeKeyword = os.postNegativeKeyword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNegativeKeywordNegativeKeywordId = os.getNegativeKeywordNegativeKeywordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNegativeKeywordNegativeKeywordId = os.putNegativeKeywordNegativeKeywordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
