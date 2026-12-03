import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1DonationsCarbonCalculate: t.procedure
    .input(
      v.object({
        origin_address: v.optional(v.number()),
        destination_address: v.optional(v.number()),
        distance_mi: v.optional(v.number()),
        weight_lb: v.number(),
        transportation_method: v.optional(v.picklist(['air', 'truck', 'rail', 'sea'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCarbonStats: t.procedure
    .input(v.partial(v.object({ id: v.number() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DonationsCreate: t.procedure
    .input(
      v.object({
        amount: v.string(),
        nonprofit_id: v.string(),
        funding_source: v.picklist(['merchant', 'customer']),
        zip_code: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCryptoCalculate: t.procedure
    .input(v.object({ count: v.optional(v.number()), currency: v.picklist(['eth', 'btc']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsIndex: t.procedure.input(v.partial(v.object({ page: v.number() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DonationsShow: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1NonprofitsList: t.procedure
    .input(v.partial(v.object({ name: v.string(), page: v.number() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NonprofitsShow: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
