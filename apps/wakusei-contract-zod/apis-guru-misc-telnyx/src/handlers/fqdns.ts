import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFqdns = os.getFqdns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFqdns = os.postFqdns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFqdnsId = os.getFqdnsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFqdnsId = os.deleteFqdnsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFqdnsId = os.patchFqdnsId.handler(async ({ input }) => { throw new Error('Not implemented') })
