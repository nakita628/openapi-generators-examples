import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaymentCreateInputSchema, PaymentSchema, PaymentsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPayments: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          invoice_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
        }),
      ),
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
    .output(PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
