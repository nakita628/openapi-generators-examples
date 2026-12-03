import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EarningsRateObjectSchema, EarningsRateSchema, EarningsRatesSchema } from '../components'

const t = initTRPC.create()

export const EarningsRatesRouter = t.router({
  getEarningsRates: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(EarningsRatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEarningsRates: t.procedure
    .input(EarningsRateSchema)
    .output(EarningsRateObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEarningsRatesEarningsRateID: t.procedure
    .input(
      v.object({
        EarningsRateID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EarningsRateObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
