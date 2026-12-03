import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrencyCodeValuesSchema, DoubleSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseReservedInstancesOfferingRouter = t.router({
  getActionPurchaseReservedInstancesOffering: t.procedure
    .input(
      z.object({
        InstanceCount: z.int(),
        ReservedInstancesOfferingId: z.string(),
        DryRun: z.boolean().exactOptional(),
        LimitPrice: z
          .object({
            Amount: z
              .intersection(
                DoubleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Used for Reserved Instance Marketplace offerings. Specifies the limit price on the total order (instanceCount * price).',
                  }),
              )
              .exactOptional(),
            CurrencyCode: z
              .intersection(
                CurrencyCodeValuesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The currency in which the <code>limitPrice</code> amount is specified. At this time, the only supported currency is <code>USD</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the limit price of a Reserved Instance offering.' })
          .exactOptional(),
        PurchaseTime: z.iso.datetime({ offset: true }).exactOptional(),
        Action: z.literal('PurchaseReservedInstancesOffering'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedInstancesOffering: t.procedure
    .input(
      z.object({
        Action: z.literal('PurchaseReservedInstancesOffering'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
