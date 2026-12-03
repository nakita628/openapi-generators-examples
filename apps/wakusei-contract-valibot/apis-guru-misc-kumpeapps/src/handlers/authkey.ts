import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthkey = os.getAuthkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthkey = os.postAuthkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthkey = os.putAuthkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuthkey = os.patchAuthkey.handler(async ({ input }) => { throw new Error('Not implemented') })
