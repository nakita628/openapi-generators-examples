import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLiterature = os.getLiterature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLiteratureSearch = os.getLiteratureSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLiteratureSearch = os.postLiteratureSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
