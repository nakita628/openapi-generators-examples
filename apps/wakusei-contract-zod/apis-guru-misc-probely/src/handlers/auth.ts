import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthObtain = os.postAuthObtain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthRefresh = os.postAuthRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthRevoke = os.postAuthRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthVerify = os.postAuthVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
