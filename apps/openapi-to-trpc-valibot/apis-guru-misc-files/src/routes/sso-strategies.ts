import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SsoStrategyEntitySchema } from '../components'

const t = initTRPC.create()

export const ssoStrategiesRouter = t.router({
  getSsoStrategies: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(SsoStrategyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSsoStrategiesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(SsoStrategyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSsoStrategiesIdSync: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
