import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVerify = os.getVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVerify = os.postVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
