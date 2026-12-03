import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHooks = os.getHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHooks = os.postHooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHooksHookId = os.getHooksHookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putHooksHookId = os.putHooksHookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHooksHookId = os.deleteHooksHookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHooksHookIdEnable = os.postHooksHookIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHooksTypes = os.getHooksTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
