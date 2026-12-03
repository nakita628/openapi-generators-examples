import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserauth = os.postUserauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserauthLoginOptions = os.postUserauthLoginOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
