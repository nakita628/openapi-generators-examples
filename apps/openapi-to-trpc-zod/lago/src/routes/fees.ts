import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrencySchema, FeeSchema, FeesPaginatedSchema } from '../components'

const t = initTRPC.create()

export const feesRouter = t.router({
  getFees: t.procedure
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
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        event_transaction_id: z
          .string()
          .meta({ examples: ['et_12345678'] })
          .exactOptional(),
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        fee_type: z
          .enum(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'])
          .meta({ examples: ['charge'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['bm_code'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'succeeded', 'failed', 'refunded'])
          .meta({ examples: ['succeeded'] })
          .exactOptional(),
        created_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        created_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
      }),
    )
    .output(FeesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeesLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(FeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeesLagoId: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        fee: z.object({
          payment_status: z
            .enum(['pending', 'succeeded', 'failed', 'refunded'])
            .meta({
              description:
                'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
              examples: ['succeeded'],
            }),
        }),
      }),
    )
    .output(FeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeesLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(FeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
