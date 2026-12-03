import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CheckUserSubscriptionResponseSchema,
  GetBroadcasterSubscriptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        user_id: z.array(z.string()).exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(GetBroadcasterSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsUser: t.procedure
    .input(z.object({ broadcaster_id: z.string(), user_id: z.string() }))
    .output(CheckUserSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
