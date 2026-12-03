import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaymentReceiptSchema, PaymentReceiptsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const paymentReceiptsRouter = t.router({
  getPaymentReceipts: t.procedure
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
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    )
    .output(PaymentReceiptsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentReceiptsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }) }),
    )
    .output(PaymentReceiptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
