import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tunnelauthRouter = t.router({
  getTunnelauth: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          cluster: v.string(),
          name: v.string(),
          port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          pb: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTunnelauth: t.procedure
    .input(
      v.partial(
        v.object({
          op: v.string(),
          id: v.string(),
          cluster: v.string(),
          name: v.string(),
          port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
