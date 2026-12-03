import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthGet = os.postAuthGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthVerify = os.postAuthVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
