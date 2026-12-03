import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AppPkgSubscriptionInfoSchema,
  AppPkgSubscriptionLinkListSchema,
  AppPkgSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(AppPkgSubscriptionLinkListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(AppPkgSubscriptionSchema))
    .output(Schema.toStandardSchemaV1(AppPkgSubscriptionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppPkgSubscriptionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
