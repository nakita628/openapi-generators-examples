import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauth2ApiV1Token = os.postOauth2ApiV1Token.handler(async ({ input }) => { throw new Error('Not implemented') })
