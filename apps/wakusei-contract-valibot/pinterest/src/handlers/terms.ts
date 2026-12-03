import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTermsRelated = os.getTermsRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTermsSuggested = os.getTermsSuggested.handler(async ({ input }) => { throw new Error('Not implemented') })
