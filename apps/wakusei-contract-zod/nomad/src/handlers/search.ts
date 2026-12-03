import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSearch = os.postSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchFuzzy = os.postSearchFuzzy.handler(async ({ input }) => { throw new Error('Not implemented') })
