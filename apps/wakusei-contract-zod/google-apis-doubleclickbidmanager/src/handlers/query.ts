import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQuery = os.postQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryQueryId = os.getQueryQueryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueryQueryId = os.postQueryQueryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueryQueryId = os.deleteQueryQueryId.handler(async ({ input }) => { throw new Error('Not implemented') })
