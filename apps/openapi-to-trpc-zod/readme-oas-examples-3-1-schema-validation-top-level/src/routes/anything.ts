import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingNumbers: t.procedure
    .input(
      z.object({
        'id-exclusive-required': z
          .number()
          .gt(10)
          .lt(20)
          .multipleOf(2)
          .default(12)
          .meta({ examples: [14] }),
        'id-exclusive-required-schema-v4': z
          .number()
          .gt(10)
          .lt(20)
          .multipleOf(2)
          .default(12)
          .meta({ examples: [14] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
