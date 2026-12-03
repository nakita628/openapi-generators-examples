import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EarningsRateObjectSchema, EarningsRateSchema, EarningsRatesSchema } from '../components'

const t = initTRPC.create()

export const EarningsRatesRouter = t.router({
  getEarningsRates: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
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
    .input(z.object({ EarningsRateID: z.uuid() }))
    .output(EarningsRateObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
