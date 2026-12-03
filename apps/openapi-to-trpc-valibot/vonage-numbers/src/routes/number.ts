import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        country: CountrySchema,
        type: v.optional(v.picklist(['landline', 'mobile-lvn', 'landline-toll-free'])),
        pattern: v.optional(v.string()),
        search_pattern: v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 0),
        features: v.optional(
          v.picklist(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE']),
        ),
        size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        index: v.optional(v.pipe(v.number(), v.integer()), 1),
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
