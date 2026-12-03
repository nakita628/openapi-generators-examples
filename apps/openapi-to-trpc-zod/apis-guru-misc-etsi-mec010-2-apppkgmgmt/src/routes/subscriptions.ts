import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppPkgSubscriptionInfoSchema,
  AppPkgSubscriptionLinkListSchema,
  AppPkgSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure.output(AppPkgSubscriptionLinkListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSubscriptions: t.procedure
    .input(AppPkgSubscriptionSchema)
    .output(AppPkgSubscriptionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .output(AppPkgSubscriptionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
