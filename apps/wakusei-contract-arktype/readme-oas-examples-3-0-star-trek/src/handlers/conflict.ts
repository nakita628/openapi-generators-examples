import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConflict = os.getConflict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConflictSearch = os.getConflictSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConflictSearch = os.postConflictSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
