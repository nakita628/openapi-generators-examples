import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAliases = os.postAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAliasesName = os.postAliasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAliasesName = os.putAliasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
