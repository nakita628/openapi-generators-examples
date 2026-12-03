import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAliasName = os.getAliasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlias = os.getAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
