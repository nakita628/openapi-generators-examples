import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStopwords = os.getStopwords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStopwordsSetId = os.getStopwordsSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStopwordsSetId = os.putStopwordsSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStopwordsSetId = os.deleteStopwordsSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
