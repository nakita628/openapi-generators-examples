import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(z.object({ topic: z.array(z.string()), 'Last-Event-ID': z.string().exactOptional() }))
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
    .input(z.object({ topic: z.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsTopicSubscriber: t.procedure
    .input(z.object({ topic: z.string(), subscriber: z.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
