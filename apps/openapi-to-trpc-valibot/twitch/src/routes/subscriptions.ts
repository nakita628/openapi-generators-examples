import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CheckUserSubscriptionResponseSchema,
  GetBroadcasterSubscriptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(v.array(v.string())),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetBroadcasterSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsUser: t.procedure
    .input(v.object({ broadcaster_id: v.string(), user_id: v.string() }))
    .output(CheckUserSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
