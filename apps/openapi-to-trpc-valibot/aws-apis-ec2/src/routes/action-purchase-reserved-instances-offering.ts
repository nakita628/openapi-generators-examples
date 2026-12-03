import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CurrencyCodeValuesSchema, DoubleSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseReservedInstancesOfferingRouter = t.router({
  getActionPurchaseReservedInstancesOffering: t.procedure
    .input(
      v.object({
        InstanceCount: v.pipe(v.number(), v.integer()),
        ReservedInstancesOfferingId: v.string(),
        DryRun: v.optional(v.boolean()),
        LimitPrice: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Amount: v.intersect([
                  DoubleSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Used for Reserved Instance Marketplace offerings. Specifies the limit price on the total order (instanceCount * price).',
                    ),
                  ),
                ]),
                CurrencyCode: v.intersect([
                  CurrencyCodeValuesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The currency in which the <code>limitPrice</code> amount is specified. At this time, the only supported currency is <code>USD</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the limit price of a Reserved Instance offering.'),
          ),
        ),
        PurchaseTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Action: v.literal('PurchaseReservedInstancesOffering'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedInstancesOffering: t.procedure
    .input(
      v.object({
        Action: v.literal('PurchaseReservedInstancesOffering'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
