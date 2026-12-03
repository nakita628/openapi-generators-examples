import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaymentRequestCreateInputSchema,
  PaymentRequestSchema,
  PaymentRequestsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const paymentRequestsRouter = t.router({
  getPaymentRequests: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          payment_status: v.pipe(
            v.picklist(['pending', 'failed', 'succeeded']),
            v.metadata({ examples: ['pending'] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
    )
    .output(PaymentRequestsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentRequests: t.procedure
    .input(PaymentRequestCreateInputSchema)
    .output(PaymentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentRequestsLagoId: t.procedure
    .input(
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }),
        ),
      }),
    )
    .output(PaymentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
