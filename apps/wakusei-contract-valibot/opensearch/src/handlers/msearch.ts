import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMsearch = os.getMsearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMsearch = os.postMsearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMsearchTemplate = os.getMsearchTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMsearchTemplate = os.postMsearchTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
