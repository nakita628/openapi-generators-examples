import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAliases = os.getAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAliases = os.postAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAliases = os.putAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAliases = os.deleteAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAliasesAll = os.getAliasesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
