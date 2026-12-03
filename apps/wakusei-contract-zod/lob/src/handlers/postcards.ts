import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPostcardsPscId = os.getPostcardsPscId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePostcardsPscId = os.deletePostcardsPscId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostcards = os.getPostcards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostcards = os.postPostcards.handler(async ({ input }) => { throw new Error('Not implemented') })
