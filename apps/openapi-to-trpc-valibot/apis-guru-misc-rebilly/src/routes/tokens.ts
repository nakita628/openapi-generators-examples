import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CompositeTokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokens: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
      ),
    )
    .output(v.array(CompositeTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokens: t.procedure
    .input(CompositeTokenSchema)
    .output(CompositeTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensToken: t.procedure
    .input(v.object({ token: v.string() }))
    .output(CompositeTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
