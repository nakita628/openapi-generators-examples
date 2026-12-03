import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponsePublicTaxRateGroupForwardPagingSchema,
  PublicTaxRateGroupSchema,
} from '../components'

const t = initTRPC.create()

export const taxRatesRouter = t.router({
  getTaxRates202609TaxRates: t.procedure
    .input(
      z.object({
        active: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicTaxRateGroupForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxRates202609TaxRatesTaxRateGroupId: t.procedure
    .input(z.object({ taxRateGroupId: z.string().meta({ examples: [null] }) }))
    .output(PublicTaxRateGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
