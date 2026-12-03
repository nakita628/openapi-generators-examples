import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHooks = os.getHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHooks = os.postHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
