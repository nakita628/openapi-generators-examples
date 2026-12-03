import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUser = os.postUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUsername = os.getUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUsernameTokenKind = os.getUserUsernameTokenKind.handler(async ({ input }) => { throw new Error('Not implemented') })
