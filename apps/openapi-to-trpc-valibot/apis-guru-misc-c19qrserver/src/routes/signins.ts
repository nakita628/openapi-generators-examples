import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SigninSchema } from '../components'

const t = initTRPC.create()

export const signinsRouter = t.router({
  getSignins: t.procedure
    .input(
      v.object({
        less_than: v.optional(v.pipe(v.number(), v.integer())),
        return_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          100,
        ),
      }),
    )
    .output(v.array(SigninSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
