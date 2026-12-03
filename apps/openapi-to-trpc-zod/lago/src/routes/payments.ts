import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentCreateInputSchema, PaymentSchema, PaymentsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPayments: t.procedure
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
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    )
    .output(PaymentsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayments: t.procedure
    .input(PaymentCreateInputSchema)
    .output(PaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
    )
    .output(PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
