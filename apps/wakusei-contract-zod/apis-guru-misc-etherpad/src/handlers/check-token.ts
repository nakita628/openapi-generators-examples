import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCheckToken = os.getCheckToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCheckToken = os.postCheckToken.handler(async ({ input }) => { throw new Error('Not implemented') })
