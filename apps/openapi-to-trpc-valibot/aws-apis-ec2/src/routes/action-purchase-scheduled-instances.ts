import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PurchaseRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseScheduledInstancesRouter = t.router({
  getActionPurchaseScheduledInstances: t.procedure
    .input(
      v.object({
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        PurchaseRequest: v.pipe(
          v.array(v.intersect([PurchaseRequestSchema, v.any()])),
          v.minLength(1),
        ),
        Action: v.literal('PurchaseScheduledInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseScheduledInstances: t.procedure
    .input(
      v.object({
        Action: v.literal('PurchaseScheduledInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
