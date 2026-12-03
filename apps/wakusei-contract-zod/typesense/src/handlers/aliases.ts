import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAliases = os.getAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAliasesAliasName = os.getAliasesAliasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAliasesAliasName = os.putAliasesAliasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAliasesAliasName = os.deleteAliasesAliasName.handler(async ({ input }) => { throw new Error('Not implemented') })
