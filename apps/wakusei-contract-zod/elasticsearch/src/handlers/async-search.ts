import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAsyncSearchId = os.getAsyncSearchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAsyncSearchId = os.deleteAsyncSearchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAsyncSearchStatusId = os.getAsyncSearchStatusId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAsyncSearch = os.postAsyncSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
