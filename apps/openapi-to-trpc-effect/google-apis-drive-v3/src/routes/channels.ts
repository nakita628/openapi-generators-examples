import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannelsStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          }),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Additional parameters controlling delivery channel behavior. Optional.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
