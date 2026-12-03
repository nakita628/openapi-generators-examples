import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlias = os.getAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAlias = os.putAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAliasName = os.getAliasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAliasName = os.postAliasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAliasName = os.putAliasName.handler(async ({ input }) => { throw new Error('Not implemented') })
