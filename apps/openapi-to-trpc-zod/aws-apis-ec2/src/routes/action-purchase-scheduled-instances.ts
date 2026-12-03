import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PurchaseRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseScheduledInstancesRouter = t.router({
  getActionPurchaseScheduledInstances: t.procedure
    .input(
      z.object({
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        PurchaseRequest: z.array(z.intersection(PurchaseRequestSchema, z.any())).min(1),
        Action: z.literal('PurchaseScheduledInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseScheduledInstances: t.procedure
    .input(
      z.object({
        Action: z.literal('PurchaseScheduledInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
