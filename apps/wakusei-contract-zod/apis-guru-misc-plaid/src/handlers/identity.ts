import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIdentityGet = os.postIdentityGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityMatch = os.postIdentityMatch.handler(async ({ input }) => { throw new Error('Not implemented') })
