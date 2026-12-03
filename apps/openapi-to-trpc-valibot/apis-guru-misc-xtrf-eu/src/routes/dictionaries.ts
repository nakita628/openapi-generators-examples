import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TimeDTOSchema } from '../components'

const t = initTRPC.create()

export const dictionariesRouter = t.router({
  getDictionariesActive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDictionariesAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDictionariesCurrencyIsoCodeExchangeRate: t.procedure
    .input(v.object({ isoCode: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDictionariesCurrencyIsoCodeExchangeRate: t.procedure
    .input(
      v.object({
        isoCode: v.string(),
        dateFrom: v.optional(TimeDTOSchema),
        exchangeRate: v.optional(v.string()),
        lastModification: v.optional(TimeDTOSchema),
        originDetails: v.optional(v.string()),
        publicationDate: v.optional(TimeDTOSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeActive: t.procedure
    .input(v.object({ type: v.string(), nameEquals: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeAll: t.procedure
    .input(v.object({ type: v.string(), nameEquals: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeId: t.procedure
    .input(
      v.object({
        type: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
