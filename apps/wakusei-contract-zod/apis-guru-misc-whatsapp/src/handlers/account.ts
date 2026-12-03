import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccount = os.postAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountShards = os.postAccountShards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountVerify = os.postAccountVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
