import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTokensListScopes = os.getTokensListScopes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensIntrospect = os.getTokensIntrospect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTokensAdminReliance = os.postTokensAdminReliance.handler(async ({ input }) => { throw new Error('Not implemented') })
