import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLookup = os.postLookup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLookupCnam = os.postLookupCnam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLookupFormat = os.postLookupFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLookupHlr = os.postLookupHlr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLookupMnp = os.postLookupMnp.handler(async ({ input }) => { throw new Error('Not implemented') })
