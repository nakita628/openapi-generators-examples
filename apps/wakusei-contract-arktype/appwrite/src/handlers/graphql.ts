import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGraphql = os.postGraphql.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphqlMutation = os.postGraphqlMutation.handler(async ({ input }) => { throw new Error('Not implemented') })
