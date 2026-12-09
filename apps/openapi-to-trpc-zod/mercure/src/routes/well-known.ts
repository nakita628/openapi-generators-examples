import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProtectedResourceMetadataSchema, SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(
      z.object({
        match: z.array(z.string()).exactOptional(),
        match_urlpattern: z.array(z.string()).exactOptional(),
        last_event_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWellKnownMercure: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownOauthProtectedResourceWellKnownMercure: t.procedure
    .output(ProtectedResourceMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptions: t.procedure.output(SubscriptionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownMercureSubscriptionsMatchTypeMatch: t.procedure
    .input(z.object({ match_type: z.string(), match: z.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber: t.procedure
    .input(z.object({ match_type: z.string(), match: z.string(), subscriber: z.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
