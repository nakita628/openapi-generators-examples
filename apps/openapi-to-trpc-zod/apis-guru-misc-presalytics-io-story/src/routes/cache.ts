import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CachePostRequestSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCache: t.procedure.input(CachePostRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCacheNonce: t.procedure.input(z.object({ nonce: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
