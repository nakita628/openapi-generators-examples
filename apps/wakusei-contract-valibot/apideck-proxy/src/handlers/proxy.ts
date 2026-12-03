import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProxy = os.getProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProxy = os.postProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProxy = os.putProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProxy = os.deleteProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProxy = os.patchProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
