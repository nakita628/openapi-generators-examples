import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1DonationsCarbonCalculate: t.procedure
    .input(
      z.object({
        origin_address: z.number().exactOptional(),
        destination_address: z.number().exactOptional(),
        distance_mi: z.number().exactOptional(),
        weight_lb: z.number(),
        transportation_method: z.enum(['air', 'truck', 'rail', 'sea']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCarbonStats: t.procedure
    .input(z.object({ id: z.number().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DonationsCreate: t.procedure
    .input(
      z.object({
        amount: z.string(),
        nonprofit_id: z.string(),
        funding_source: z.enum(['merchant', 'customer']),
        zip_code: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsCryptoCalculate: t.procedure
    .input(z.object({ count: z.number().exactOptional(), currency: z.enum(['eth', 'btc']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsIndex: t.procedure
    .input(z.object({ page: z.number().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DonationsShow: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1NonprofitsList: t.procedure
    .input(z.object({ name: z.string().exactOptional(), page: z.number().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NonprofitsShow: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
