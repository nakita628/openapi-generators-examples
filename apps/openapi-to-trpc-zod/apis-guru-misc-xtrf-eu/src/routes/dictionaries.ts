import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ isoCode: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDictionariesCurrencyIsoCodeExchangeRate: t.procedure
    .input(
      z.object({
        isoCode: z.string(),
        dateFrom: TimeDTOSchema.exactOptional(),
        exchangeRate: z.string().exactOptional(),
        lastModification: TimeDTOSchema.exactOptional(),
        originDetails: z.string().exactOptional(),
        publicationDate: TimeDTOSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeActive: t.procedure
    .input(z.object({ type: z.string(), nameEquals: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeAll: t.procedure
    .input(z.object({ type: z.string(), nameEquals: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeId: t.procedure
    .input(
      z.object({
        type: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
