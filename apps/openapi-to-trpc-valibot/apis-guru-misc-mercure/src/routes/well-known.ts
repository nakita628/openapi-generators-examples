import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(v.object({ topic: v.array(v.string()), 'Last-Event-ID': v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWellKnownMercure: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownMercureSubscriptions: t.procedure.output(SubscriptionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownMercureSubscriptionsTopic: t.procedure
    .input(v.object({ topic: v.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsTopicSubscriber: t.procedure
    .input(v.object({ topic: v.string(), subscriber: v.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
