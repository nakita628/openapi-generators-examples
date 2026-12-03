import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postHooks = os.postHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHooksId = os.deleteHooksId.handler(async ({ input }) => { throw new Error('Not implemented') })
