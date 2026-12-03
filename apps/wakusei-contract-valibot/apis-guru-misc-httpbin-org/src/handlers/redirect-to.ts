import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRedirectTo = os.getRedirectTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRedirectTo = os.postRedirectTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRedirectTo = os.putRedirectTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRedirectTo = os.deleteRedirectTo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRedirectTo = os.patchRedirectTo.handler(async ({ input }) => { throw new Error('Not implemented') })
