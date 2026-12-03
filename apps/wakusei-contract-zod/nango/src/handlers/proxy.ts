import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProxyAnyPath = os.getProxyAnyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProxyAnyPath = os.postProxyAnyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProxyAnyPath = os.putProxyAnyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProxyAnyPath = os.deleteProxyAnyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProxyAnyPath = os.patchProxyAnyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
