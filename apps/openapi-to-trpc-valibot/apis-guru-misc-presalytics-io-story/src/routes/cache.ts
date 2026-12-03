import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CachePostRequestSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  postCache: t.procedure.input(CachePostRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCacheNonce: t.procedure
    .input(
      v.object({
        nonce: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
