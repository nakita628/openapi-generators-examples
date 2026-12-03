import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnythingId = os.getAnythingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingId = os.postAnythingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingIdAction = os.getAnythingIdAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingIdActionId = os.getAnythingIdActionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingIdOverride = os.getAnythingIdOverride.handler(async ({ input }) => { throw new Error('Not implemented') })
