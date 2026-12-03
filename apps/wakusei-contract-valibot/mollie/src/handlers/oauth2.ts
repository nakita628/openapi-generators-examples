import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauth2Tokens = os.postOauth2Tokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOauth2Tokens = os.deleteOauth2Tokens.handler(async ({ input }) => { throw new Error('Not implemented') })
