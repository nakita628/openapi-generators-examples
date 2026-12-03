import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingNumbers: t.procedure
    .input(
      v.object({
        'id-exclusive-required': v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(10), v.ltValue(20), v.multipleOf(2)), 12),
          v.metadata({ examples: [14] }),
        ),
        'id-exclusive-required-schema-v4': v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(10), v.ltValue(20), v.multipleOf(2)), 12),
          v.metadata({ examples: [14] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
