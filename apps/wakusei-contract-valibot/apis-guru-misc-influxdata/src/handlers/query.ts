import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQuery = os.postQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryAnalyze = os.postQueryAnalyze.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryAst = os.postQueryAst.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuerySuggestions = os.getQuerySuggestions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuerySuggestionsName = os.getQuerySuggestionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
