import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuoteSchema, QuoteVersionsPaginatedSchema, QuotesPaginatedSchema } from '../components'

const t = initTRPC.create()

export const quotesRouter = t.router({
  getQuotes: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        'status[]': z.array(z.enum(['draft', 'approved', 'voided'])).exactOptional(),
        'order_type[]': z
          .array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off']))
          .exactOptional(),
        'number[]': z
          .array(z.string().regex(/^QT-\d{4}-\d{4,}$/))
          .meta({ examples: [['QT-2026-0001', 'QT-2026-0002']] })
          .exactOptional(),
        'owner_id[]': z
          .array(z.uuid())
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'external_customer_id[]': z
          .array(z.string())
          .meta({ examples: [['external_id_1234']] })
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2026-01-01'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2026-12-31'] })
          .exactOptional(),
      }),
    )
    .output(QuotesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(QuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesLagoIdVersions: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(QuoteVersionsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
