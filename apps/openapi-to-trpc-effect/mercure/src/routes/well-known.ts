import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProtectedResourceMetadataSchema, SubscriptionsSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownMercure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match: Schema.optionalKey(Schema.Array(Schema.String)),
          match_urlpattern: Schema.optionalKey(Schema.Array(Schema.String)),
          last_event_id: Schema.optionalKey(Schema.String),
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
    .output(Schema.toStandardSchemaV1(ProtectedResourceMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(SubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsMatchTypeMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ match_type: Schema.String, match: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match_type: Schema.String,
          match: Schema.String,
          subscriber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
