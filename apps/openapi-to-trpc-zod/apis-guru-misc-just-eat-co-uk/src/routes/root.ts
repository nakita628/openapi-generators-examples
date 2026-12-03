import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  postTenantOrdersOrderIdQueriesAttempteddelivery: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        orderId: z.string(),
        ReasonCode: z
          .enum(['problem_with_address', 'no_answer'])
          .meta({ description: 'The reason the attempted delivery event was created' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        orderId: z.string(),
        NewDueDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Updated due date for delivery of the order' })
          .exactOptional(),
        Status: z
          .enum(['driver_at_address', 'repreparing'])
          .meta({ description: 'The current status of the order' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
