import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionReactivationSchema } from '../components'

const t = initTRPC.create()

export const subscriptionReactivationsRouter = t.router({
  getSubscriptionReactivations: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(SubscriptionReactivationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionReactivations: t.procedure
    .input(SubscriptionReactivationSchema)
    .output(SubscriptionReactivationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionReactivationsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(SubscriptionReactivationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
