import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProtectedResourceMetadataSchema, SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(
      v.partial(
        v.object({
          match: v.array(v.string()),
          match_urlpattern: v.array(v.string()),
          last_event_id: v.string(),
        }),
      ),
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
    .input(v.object({ match_type: v.string(), match: v.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber: t.procedure
    .input(v.object({ match_type: v.string(), match: v.string(), subscriber: v.string() }))
    .output(SubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
