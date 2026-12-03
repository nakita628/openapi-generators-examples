import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateTaxRateRequestSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
  TaxRateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const taxRatesRouter = t.router({
  getTaxRates: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        page_token: PageTokenSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: PageTokenSchema.exactOptional(),
        tax_rates: z.array(TaxRateResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxRates: t.procedure
    .input(CreateTaxRateRequestSchema)
    .output(ResourceCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxRatesTaxRateId: t.procedure
    .input(
      z.object({
        tax_rate_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
      }),
    )
    .output(TaxRateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaxRatesTaxRateId: t.procedure
    .input(
      z.object({
        tax_rate_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTaxRatesTaxRateId: t.procedure
    .input(
      z.object({
        tax_rate_id: z.uuid().meta({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        name: z
          .string()
          .min(1)
          .max(20)
          .meta({ description: 'The new name for the tax rate.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
