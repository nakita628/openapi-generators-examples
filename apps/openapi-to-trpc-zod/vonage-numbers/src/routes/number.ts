import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AvailableNumbersSchema, CountrySchema, ResponseSchema } from '../components'

const t = initTRPC.create()

export const numberRouter = t.router({
  postNumberBuy: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNumberCancel: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumberSearch: t.procedure
    .input(
      z.object({
        country: CountrySchema,
        type: z.enum(['landline', 'mobile-lvn', 'landline-toll-free']).exactOptional(),
        pattern: z.string().exactOptional(),
        search_pattern: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(0)
          .exactOptional(),
        features: z
          .enum(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE'])
          .exactOptional(),
        size: z.int().max(100).default(10).exactOptional(),
        index: z.int().default(1).exactOptional(),
      }),
    )
    .output(AvailableNumbersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberUpdate: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
