import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAliases = os.getAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAliases = os.postAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAliasesAliasId = os.putAliasesAliasId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAliasesAliasId = os.deleteAliasesAliasId.handler(async ({ input }) => { throw new Error('Not implemented') })
